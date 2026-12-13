document.addEventListener(
    "keydown",
    (e) => {
        if (["Space", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].indexOf(e.code) > -1) {
            const ignoreTypes = ["input", "textarea", "select", "button"];
            const isContentEditable = e.target.getAttribute("contenteditable") === "true";
            if (ignoreTypes.indexOf(e.target.tagName.toLowerCase()) > -1 || isContentEditable) {
                return;
            }
            e.preventDefault();
        }
    },
    false
);

// --------- LOADING SCREEN ---------
// Counts the files the page is waiting for (fonts, hero background, every image on the page, plus
// whatever other scripts hand to Loader.track) and stacks blocks up the screen as they arrive. The
// blocks are cut from the hero picture, lined up exactly where the hero shows it, so at 100% the
// loading screen already is the hero and simply goes away. Gives up waiting after MAX_WAIT ms so one
// slow file can't hold the page hostage.
const Loader = (() => {
    const MAX_WAIT = 20000;
    const MAX_STEP = 1.6; // most the shown percentage moves per frame, so the build always plays out
    const EXIT_MS = 650; // the number rises out of its line while the hero title rises in behind it
    const screen = document.querySelector(".loadingScreen");
    const heroUrl = getComputedStyle(document.getElementById("banner")).backgroundImage.match(/url\("?(.*?)"?\)/)?.[1];
    const heroImage = new Image();
    if (heroUrl) heroImage.src = heroUrl;
    // Navy blocks until the hero picture arrives, then the picture shows through them.
    const wipe = BlockWipe.create({ color: "navy", seed: 7, canvas: screen.querySelector(".loaderCanvas"), decorate });
    const percentEl = document.querySelector(".loaderPercent");
    let total = 0;
    let done = 0;
    let shown = 0; // the percentage on screen, which eases toward the real one
    let finished = false;
    let counting = false; // only finish once every script has had the chance to add its files
    let exitStart = 0;

    function track(promise) {
        total++;
        Promise.resolve(promise)
            .catch(() => {}) // a missing file still counts as dealt with
            .finally(() => {
                done++;
                check();
            });
        return promise;
    }

    function trackImage(img) {
        if (img.complete) return;
        track(new Promise((resolve) => {
            img.addEventListener("load", resolve, { once: true });
            img.addEventListener("error", resolve, { once: true });
        }));
    }

    function decorate(ctx, w, h) {
        drawHero(ctx, w, h);
        drawText(ctx, w);
    }

    // Fills the blocks with the hero picture, sized and placed like the hero's CSS background
    // (cover, centred across, 80% down).
    function drawHero(ctx, w, h) {
        if (!heroImage.complete || !heroImage.naturalWidth) return;
        const scale = Math.max(w / heroImage.naturalWidth, h / heroImage.naturalHeight);
        const dw = heroImage.naturalWidth * scale;
        const dh = heroImage.naturalHeight * scale;
        ctx.globalCompositeOperation = "source-atop"; // only inside the blocks
        ctx.drawImage(heroImage, (w - dw) * 0.5, (h - dh) * 0.8, dw, dh);
        ctx.globalCompositeOperation = "source-over";
    }

    // The percentage (where the hero title will appear) is drawn on the canvas so it can flip to
    // off-white wherever a block has climbed behind it.
    function drawText(ctx, w) {
        const percent = percentEl.textContent;
        const big = `${0.105 * w}px Helina, sans-serif`;
        ctx.font = big;
        ctx.textBaseline = "alphabetic"; // measure against the baseline the number is drawn on
        const capTop = 0.028 * w;
        const ascent = ctx.measureText("0").actualBoundingBoxAscent;
        const baseline = capTop + ascent;
        // On the way out the number rises up out of its line, masked so it never shows outside it.
        const t = exitStart ? Math.min(1, (performance.now() - exitStart) / EXIT_MS) : 0;
        const eased = t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
        const drop = eased * (ascent + 0.03 * w);
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, capTop - 0.01 * w, w, ascent + 0.02 * w);
        ctx.clip();
        if (exitStart) {
            // Handing over: the hero itself is showing underneath now, so just the number, off-white.
            ctx.fillStyle = "#f4efec";
            ctx.textAlign = "left";
            ctx.textBaseline = "alphabetic";
            ctx.fillText(percent, 0.028 * w, baseline - drop);
            ctx.restore();
            return;
        }
        const write = (fill, mode) => {
            ctx.globalCompositeOperation = mode;
            ctx.fillStyle = fill;
            ctx.font = big;
            ctx.textAlign = "left";
            ctx.textBaseline = "alphabetic";
            ctx.fillText(percent, 0.028 * w, baseline - drop);
        };
        write("#f4efec", "source-atop"); // off-white, only where there are blocks
        write("#0b1f32", "destination-over"); // navy, only where there aren't
        ctx.restore();
    }

    function check() {
        if (counting && !finished && done >= total) finish();
    }

    function finish() {
        finished = true;
        done = total;
        // Let the blocks cover the screen and hold a beat. Then the number rises away while the page
        // starts (the hero title rises in where the number was), and the loading screen, which by
        // now looks exactly like the hero, goes away.
        const handOver = () => {
            exitStart = performance.now();
            screen.classList.add("handingOver"); // the hero shows through; only the number is left
            init();
            setTimeout(() => screen.classList.add("hideLoader"), EXIT_MS);
        };
        const waitForCover = () => (shown >= 100 ? setTimeout(handOver, 250) : requestAnimationFrame(waitForCover));
        waitForCover();
    }

    function draw() {
        const real = total ? (done / total) * 100 : 0;
        const gap = real - shown;
        shown += Math.min(gap, MAX_STEP, Math.max(gap * 0.1, 0.3));
        if (real - shown < 0.05) shown = real;
        percentEl.textContent = String(Math.floor(shown));
        // Fully covered exactly at 100%. While handing over, no blocks: the real hero is underneath.
        wipe.progress = exitStart ? 0 : (shown / 100) * BlockWipe.SWAP;
        if (!screen.classList.contains("hideLoader")) requestAnimationFrame(draw);
    }

    // What the first screens need: the page's eager images, the hero picture and both fonts.
    // Pictures further down are loading="lazy"; they start once this screen is gone (init below).
    Array.from(document.images)
        .filter((img) => img.loading !== "lazy")
        .forEach(trackImage);
    trackImage(heroImage);
    track(document.fonts.load('1em "Helina"'));
    track(document.fonts.load('1em "Geist"'));

    // Deferred scripts have all run (and added their files) by the time the DOM is ready.
    document.addEventListener("DOMContentLoaded", () => {
        counting = true;
        check();
    });
    setTimeout(() => !finished && finish(), MAX_WAIT);
    requestAnimationFrame(draw);

    return { track, trackImage };
})();

// Starts smooth scrolling and reveals the hero title (called by the Loader above).
let lenis;

function init() {
    window.scrollTo(0, 0);
    lenis = new Lenis();

    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
    document.querySelector(".main-title").classList.add("reveal");
    document.querySelector(".mainTitle3").classList.add("reveal");
    document.dispatchEvent(new Event("loaded"));

    // Now fetch the pictures further down in the background, so they're ready before anyone
    // scrolls that far (the pinned sections move them about, so don't leave it to "lazy").
    setTimeout(() => {
        document.querySelectorAll('img[loading="lazy"]').forEach((img) => (img.loading = "eager"));
    }, 800);
}
