// Block transitions. Where the page changes between dark and light, it holds still while solid
// blocks in the next section's colour stack up from the bottom of the screen, column by column,
// each block landing on the one below it. Once they cover the screen, the section
// underneath is covered in the same colour (class "wipeCovered") and the page carries on.
//
// A wipe's progress runs 0..1 and the blocks cover the screen at SWAP. Progress comes from
// scrolling through a sticky "pin" (BlockWipe.pinned) or from a GSAP timeline (BlockWipe.create).
// A wipe given its own canvas (the loading screen's) draws there instead of on the shared one.
const BlockWipe = (() => {
    const SWAP = 0.97; // progress at which the blocks fully cover the screen

    // The colours of the sections the blocks lead into.
    const COLORS = { light: "#f4efec", dark: "#0e0d0d", navy: "#0b1f32" };

    const canvas = document.createElement("canvas");
    canvas.className = "blockWipeCanvas";
    canvas.setAttribute("aria-hidden", "true");
    document.body.append(canvas);
    const ctx = canvas.getContext("2d");

    const wipes = []; // wipes on the shared canvas
    const ownCanvas = []; // wipes with a canvas of their own
    const pins = [];
    let w = 0, h = 0, size = 0, cols = 0, rows = 0, offsetX = 0;
    let frame = 0;

    function random(seed) {
        // mulberry32: small seeded generator, so each transition builds the same way every time
        return () => {
            seed |= 0;
            seed = (seed + 0x6d2b79f5) | 0;
            let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
            t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
            return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
        };
    }

    const clamp = (v, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));

    // When each block is placed, as a share of the build. Every column stacks one block at a time
    // on top of the last. Columns start at different times and climb at uneven paces, so the top
    // edge stays ragged.
    function plan(seed) {
        const rnd = random(seed * 7919);
        const at = new Float32Array(cols * rows);
        let start = rnd() * 0.15;
        for (let c = 0; c < cols; c++) {
            start = clamp(start + (rnd() - 0.5) * 0.16, 0, 0.3);
            const span = (1 - start) * (0.8 + 0.2 * rnd()); // when this column reaches the top
            const slots = Array.from({ length: rows }, () => 0.4 + rnd());
            const total = slots.reduce((sum, slot) => sum + slot, 0);
            let t = start;
            for (let r = 0; r < rows; r++) {
                const slot = (span * slots[r]) / total;
                t += slot;
                at[c * rows + r] = t;
            }
        }
        return at;
    }

    function layout() {
        w = window.innerWidth;
        h = window.innerHeight;
        // Blocks about 1/16 of the screen wide.
        size = Math.max(32, Math.round(w / 16));
        cols = Math.ceil(w / size);
        rows = Math.ceil(h / size);
        offsetX = Math.floor((w - cols * size) / 2);
        for (const c of [canvas, ...ownCanvas.map((wipe) => wipe.canvas)]) {
            c.width = w;
            c.height = h;
            c.style.width = `${w}px`;
            c.style.height = `${h}px`;
        }
        [...wipes, ...ownCanvas].forEach((wipe) => (wipe.plan = null));
        ownCanvas.forEach((wipe) => draw(wipe, wipe.canvas.getContext("2d")));
        pins.forEach((pin) => pin.layout());
    }

    function draw(wipe, ctx) {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = wipe.color;
        const build = clamp(wipe.progress / SWAP);

        wipe.plan ??= plan(wipe.seed);
        const at = wipe.plan;
        for (let c = 0; c < cols; c++) {
            const x = offsetX + c * size;
            for (let r = 0; r < rows; r++) {
                const i = c * rows + r;
                if (build < at[i]) break; // the rest of this column isn't placed yet
                // +1 so neighbouring blocks overlap and leave no hairline gaps
                ctx.fillRect(x, h - (r + 1) * size, size + 1, size + 1);
            }
        }
        wipe.decorate?.(ctx, w, h);
    }

    function render() {
        frame = 0;
        // Normally one at a time. The back-to-top wipe (made last) wins while the page's own
        // wipes rewind underneath it during the jump.
        const active = wipes.findLast((wipe) => wipe.progress > 0 && wipe.progress < 1);
        canvas.style.display = active ? "block" : "none";
        if (active) draw(active, ctx);
    }

    const requestRender = () => (frame ||= requestAnimationFrame(render));

    // A wipe to drive yourself, e.g. from a GSAP timeline: gsap.to(wipe, { progress: 1 }).
    // onCover(true) runs when the blocks cover the screen, onCover(false) when that is undone.
    // decorate(ctx, w, h), if given, draws extra things over the blocks each frame.
    function create({ color, seed = 1, onCover, canvas: own, decorate }) {
        let progress = 0;
        let covered = false;
        let ownFrame = 0;
        const wipe = {
            color: COLORS[color],
            seed,
            plan: null,
            canvas: own,
            decorate,
            get progress() {
                return progress;
            },
            set progress(value) {
                progress = clamp(value);
                const nowCovered = progress >= SWAP;
                if (nowCovered !== covered) {
                    covered = nowCovered;
                    onCover?.(covered);
                }
                if (!own) return requestRender();
                ownFrame ||= requestAnimationFrame(() => {
                    ownFrame = 0;
                    draw(wipe, own.getContext("2d"));
                });
            },
        };
        if (own) {
            ownCanvas.push(wipe);
            own.width = w;
            own.height = h;
            own.style.width = `${w}px`;
            own.style.height = `${h}px`;
        } else {
            wipes.push(wipe);
        }
        return wipe;
    }

    // Covers an element in the wipe's flat colour while the blocks cover the screen.
    function coverer(element, color) {
        element.style.setProperty("--wipe-color", COLORS[color]);
        return (covered) => element.classList.toggle("wipeCovered", covered);
    }

    // A scroll-driven wipe: `pin` is made tall enough that its sticky `stage` holds the screen for
    // `hold` screens of scrolling, then for `length` screens while the blocks build and settle.
    // `hold` can be a function, read again whenever the page is laid out (see refresh).
    function pinned({ pin, stage, color, hold = 0.1, length = 1.2, seed, onCover }) {
        const cover = coverer(stage, color);
        const wipe = create({
            color,
            seed,
            onCover: (covered) => {
                cover(covered);
                onCover?.(covered);
            },
        });
        const holdNow = () => (typeof hold === "function" ? hold() : hold);
        const entry = {
            layout: () => (pin.style.height = `${(1 + holdNow() + length) * h}px`),
            update: () => {
                const scrolled = -pin.getBoundingClientRect().top;
                wipe.progress = (scrolled - holdNow() * h) / (length * h);
            },
        };
        pins.push(entry);
        entry.layout();
        entry.update();
        return wipe;
    }

    layout();
    window.addEventListener("resize", () => {
        layout();
        pins.forEach((pin) => pin.update());
        requestRender();
    });
    window.addEventListener("scroll", () => pins.forEach((pin) => pin.update()), { passive: true });

    // Lays the pins out again, e.g. once something they depend on (a hold length) has changed.
    function refresh() {
        pins.forEach((pin) => {
            pin.layout();
            pin.update();
        });
    }

    return { create, pinned, coverer, refresh, SWAP };
})();
