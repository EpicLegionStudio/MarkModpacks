// Starfield behind the black part of the page: the "many more modpacks" heading and the mods
// section. Square stars at different depths drift up slower than the page while it scrolls, then
// stream outward as the mod pictures fly past, so it feels like moving forward through space.
// Now and then a blocky shooting star crosses the sky; click one to make a wish.
//
// It draws on one fixed canvas behind those two sections (their backgrounds are see-through, see
// static.css) and only runs while they are on screen.

const Starfield = (() => {
    const intro = document.querySelector(".introHeading");
    const mods = document.querySelector(".modSection");
    if (!intro || !mods) return null;

    const Z_NEAR = 0.6; // nearest a star gets before it wraps round to the back
    const Z_FAR = 4;
    const DRIFT = 0.35; // how fast the nearest stars rise, as a share of the scroll
    const PIN_DRIFT = 0.04; // the same, once the mods section holds the screen
    const BLEND = 0.6; // screens of scrolling over which rising turns into flying forward
    const PASSES = 1.6; // how many times the whole field streams past during the mods section
    const RAMP = 0.9; // screens below the top of the black part over which the stars fill in
    const SHOT_EVERY = [7000, 14000]; // ms between shooting stars
    const STAR = "244, 239, 236";

    const canvas = document.createElement("canvas");
    canvas.className = "starfield";
    canvas.setAttribute("aria-hidden", "true");
    document.body.prepend(canvas);
    const ctx = canvas.getContext("2d");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    let w = 0;
    let h = 0;
    let dpr = 1;
    let stars = [];
    let running = false;
    let raf = 0;
    let shot = null; // the shooting star crossing now
    let nextShot = 0;
    let sparks = []; // the burst when you catch one

    const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
    const mod = (a, n) => ((a % n) + n) % n;

    function seeded(seed) {
        let a = seed >>> 0;
        return () => {
            a = (a + 0x6d2b79f5) >>> 0;
            let t = a;
            t = Math.imul(t ^ (t >>> 15), t | 1);
            t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
            return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
        };
    }

    // Stars live in a box in front of the camera: x and y in screen pixels at depth 1, z between
    // Z_NEAR and Z_FAR. The same seed gives the same sky every visit.
    function build() {
        w = window.innerWidth;
        h = window.innerHeight;
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
        const r = seeded(42);
        const count = Math.round(clamp((800 * w * h) / (1920 * 1000), 320, 1300));
        stars = Array.from({ length: count }, () => ({
            x: (r() - 0.5) * w * Z_FAR,
            y: r(),
            z: Z_NEAR + r() * (Z_FAR - Z_NEAR),
            shade: [0.5, 0.75, 1][Math.floor(r() * 3)],
            gate: r(), // where in the fill-in ramp this star appears
            twinkle: r() < 0.14 ? { period: 1800 + r() * 3500, phase: r() } : null,
        }));
    }

    // Where the camera is, worked out from the scroll position alone, so scrolling back plays
    // everything backwards.
    function camera() {
        const y = window.scrollY;
        const spacer = mods.parentElement.classList.contains("pin-spacer") ? mods.parentElement : mods;
        const span = spacer.getBoundingClientRect();
        const introRect = intro.getBoundingClientRect();
        const modStart = span.top + y;
        const pinLength = Math.max(1, span.height - h);
        const rising = Math.min(y, modStart) - (introRect.top + y);
        // Past the start of the mods section, rising hands over to flying forward over BLEND
        // screens: `forward` is the scroll so far weighted by how far that handover has got.
        const u = Math.max(0, y - modStart);
        const b = BLEND * h;
        const forward = u < b ? (u * u) / (2 * b) : b / 2 + (u - b);
        return {
            camY: DRIFT * (rising + u - forward) + PIN_DRIFT * forward,
            camZ: (PASSES * (Z_FAR - Z_NEAR) * forward) / pinLength,
            edge: introRect.top,
            // Off once the off-white blocks have covered the mods section: below it there is a gap
            // before the team section that must show the page's off-white, not stars.
            visible: introRect.top < h + 100 && span.bottom > -100 && !mods.classList.contains("wipeCovered"),
        };
    }

    function square(x, y, size, alpha) {
        const s = Math.max(1, Math.round(size * dpr));
        ctx.globalAlpha = alpha;
        ctx.fillRect(Math.round(x * dpr - s / 2), Math.round(y * dpr - s / 2), s, s);
    }

    function drawStars(cam, now, still) {
        const band = h * Z_FAR * 1.15;
        const depth = Z_FAR - Z_NEAR;
        for (const s of stars) {
            const z = Z_NEAR + mod(s.z - Z_NEAR - cam.camZ, depth);
            const sx = w / 2 + s.x / z;
            const sy = h / 2 + (mod(s.y * band - cam.camY, band) - band / 2) / z;
            if (sx < -4 || sx > w + 4 || sy < -4 || sy > h + 4) continue;
            // Thin at the top of the black part, filling in further down.
            if (s.gate > clamp((sy - cam.edge) / (RAMP * h), 0, 1)) continue;
            // Twinkling stars switch off for a moment now and then (no fading).
            if (!still && s.twinkle && mod(now / s.twinkle.period + s.twinkle.phase, 1) < 0.07) continue;
            const size = z < 1 ? 4 : z < 1.6 ? 3 : z < 2.8 ? 2 : 1;
            square(sx, sy, size, s.shade * (z < 2.8 ? 1 : 0.7));
        }
    }

    // ---------- Shooting stars ----------

    const TRAIL = 26; // squares in the trail
    const STEP = 8; // px between them

    function launch(now) {
        const dir = Math.random() < 0.5 ? -1 : 1;
        const angle = ((18 + Math.random() * 16) * Math.PI) / 180;
        shot = {
            x0: w * (0.2 + Math.random() * 0.6),
            y0: h * (0.06 + Math.random() * 0.3),
            dx: dir * Math.cos(angle),
            dy: Math.sin(angle),
            speed: w * (0.38 + Math.random() * 0.14), // px a second
            born: now,
            life: 1500 + Math.random() * 500,
            head: null,
            tail: null,
        };
    }

    // A square head with a stepped trail of smaller, dimmer squares behind it. The trail grows
    // at the start, and at the end the head burns out and the tail catches up.
    function drawShot(now) {
        const t = (now - shot.born) / shot.life;
        if (t >= 1) {
            shot = null;
            document.documentElement.classList.remove("wishable");
            return;
        }
        const travelled = (shot.speed * (now - shot.born)) / 1000;
        const grown = Math.min(1, t / 0.2) * TRAIL;
        const burnt = t > 0.7 ? ((t - 0.7) / 0.3) * TRAIL : 0;
        shot.head = shot.tail = null;
        for (let k = Math.ceil(burnt); k < grown; k++) {
            const along = travelled - k * STEP;
            if (along < 0) break;
            // Snapped to a 2px grid so the trail steps like pixels instead of a smooth line.
            const x = Math.round((shot.x0 + shot.dx * along) / 2) * 2;
            const y = Math.round((shot.y0 + shot.dy * along) / 2) * 2;
            const size = k < 2 ? 5 : k < 7 ? 4 : k < 14 ? 3 : k < 20 ? 2 : 1;
            square(x, y, size, 1 - (k / TRAIL) * 0.75);
            shot.head ??= { x, y };
            shot.tail = { x, y };
        }
    }

    function distanceToShot(px, py) {
        if (!shot?.head) return Infinity;
        const { head, tail } = shot;
        const vx = tail.x - head.x;
        const vy = tail.y - head.y;
        const k = clamp(((px - head.x) * vx + (py - head.y) * vy) / (vx * vx + vy * vy || 1), 0, 1);
        return Math.hypot(px - (head.x + vx * k), py - (head.y + vy * k));
    }

    function makeWish(x, y) {
        shot = null;
        document.documentElement.classList.remove("wishable");
        sparks = Array.from({ length: 14 }, (_, i) => {
            const a = (i / 14) * Math.PI * 2 + Math.random() * 0.3;
            const v = 60 + Math.random() * 110;
            return { x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, born: performance.now(), size: Math.random() < 0.4 ? 3 : 2 };
        });
        const note = document.createElement("span");
        note.className = "wishNote";
        note.textContent = "Wish made";
        note.style.left = `${x}px`;
        note.style.top = `${y}px`;
        document.body.append(note);
        note.addEventListener("animationend", () => note.remove());
    }

    function drawSparks(now) {
        sparks = sparks.filter((p) => now - p.born < 700);
        for (const p of sparks) {
            const t = (now - p.born) / 1000;
            square(Math.round((p.x + p.vx * t) / 2) * 2, Math.round((p.y + p.vy * t + 120 * t * t) / 2) * 2, p.size, 1 - (now - p.born) / 700);
        }
    }

    // ---------- Running ----------

    function frame(now) {
        raf = 0;
        const cam = camera();
        if (!cam.visible) {
            stop();
            return;
        }
        const still = reducedMotion.matches;
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = `rgb(${STAR})`;
        drawStars(cam, now, still);
        if (!still) {
            if (!nextShot) nextShot = now + 2500;
            if (!shot && now >= nextShot) {
                launch(now);
                nextShot = now + SHOT_EVERY[0] + Math.random() * (SHOT_EVERY[1] - SHOT_EVERY[0]);
            }
            if (shot) drawShot(now);
            drawSparks(now);
        }
        ctx.globalAlpha = 1;
        // Keep animating for the twinkles and shooting stars; with reduced motion, only redraw
        // when the page scrolls.
        if (!still) raf = requestAnimationFrame(frame);
    }

    function start() {
        if (!running) {
            running = true;
            canvas.style.display = "block";
        }
        if (!raf) raf = requestAnimationFrame(frame);
    }

    function stop() {
        running = false;
        canvas.style.display = "none";
        cancelAnimationFrame(raf);
        raf = 0;
        shot = null;
        sparks = [];
        nextShot = 0;
        document.documentElement.classList.remove("wishable");
    }

    function check() {
        if (camera().visible) start();
        else if (running) stop();
    }

    build();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", () => {
        build();
        check();
    });
    check();

    // Shooting stars can be caught: the cursor turns into the pointer over one.
    document.addEventListener("pointermove", (e) => {
        document.documentElement.classList.toggle("wishable", running && distanceToShot(e.clientX, e.clientY) < 36);
    }, { passive: true });
    document.addEventListener("pointerdown", (e) => {
        if (running && distanceToShot(e.clientX, e.clientY) < 36) makeWish(e.clientX, e.clientY);
    });

    return {
        check,
        // Where the shooting star crossing now is (its head), or null.
        get shotHead() {
            return shot?.head ?? null;
        },
    };
})();
