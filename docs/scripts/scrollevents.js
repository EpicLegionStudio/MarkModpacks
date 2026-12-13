const headingEl = document.querySelector(".introHeading");
const scrollThumb = document.querySelector(".scrollBarThumb");
const scrollBarTrack = document.querySelector(".scrollBarTrack");

// Statement panel: each line fills in (gray -> navy) as it scrolls up through the screen.
const statements = Array.from(document.querySelectorAll(".statement")).map((el) => {
    const chars = Array.from(el.textContent.trim().replace(/\s*\n\s*/g, "\n"));
    el.textContent = "";
    const spans = chars.map((char) => {
        const span = document.createElement("span");
        span.textContent = char;
        el.append(span);
        return span;
    });
    return { el, spans };
});

function updateStatements() {
    const vh = window.innerHeight;
    statements.forEach(({ el, spans }) => {
        const top = el.getBoundingClientRect().top;
        const progress = Math.min(1, Math.max(0, (vh * 0.85 - top) / (vh * 0.4)));
        const filled = Math.round(progress * spans.length);
        spans.forEach((span, i) => span.classList.toggle("highlight", i < filled));
    });
}

// --------- BLOCK TRANSITIONS (blockwipe.js) ---------
// Each change between dark and light holds the screen while blocks of the next colour build up.
const WIPE_LENGTH = 1.2; // screens of scrolling a transition takes
let wipesReady = false; // the scrollbar theme reads all four wipes

// 1. Hero (navy) -> off-white statements and gallery.
const heroWipe = BlockWipe.pinned({
    pin: document.querySelector(".bannerContainer"),
    stage: document.getElementById("banner"),
    color: "light",
    hold: 0.08,
    length: WIPE_LENGTH,
    seed: 1,
    onCover: updateScrollbarTheme,
});

// 2. Modpack gallery (off-white) -> black "many more modpacks" part. The gallery stays put for a
// moment (galleryHold in modpacks.js), then the blocks come.
const galleryWipe = BlockWipe.pinned({
    pin: document.getElementById("galleryPin"),
    stage: document.getElementById("galleryStage"),
    color: "dark",
    hold: galleryHold,
    length: WIPE_LENGTH,
    seed: 2,
    onCover: updateScrollbarTheme,
});

// 3. End of the mods section (black) -> off-white team section. Driven by the mods timeline below.
const coverModSection = BlockWipe.coverer(document.querySelector(".modSection"), "light");
const teamWipe = BlockWipe.create({
    color: "light",
    seed: 3,
    onCover: (covered) => {
        coverModSection(covered);
        document.body.classList.toggle("bg-primary", covered);
        updateScrollbarTheme();
    },
});

// 4. "Stay Epic" (end of the team timeline) -> off-white page end.
const coverTeamSection = BlockWipe.coverer(document.querySelector(".team-section"), "light");
const endWipe = BlockWipe.create({
    color: "light",
    seed: 4,
    onCover: (covered) => {
        coverTeamSection(covered);
        updateScrollbarTheme();
    },
});

// 5. Back to top (page end button): navy blocks build over the page, it jumps to the top under
// them, and the blocks come back down the way they went up (last placed, first gone), showing
// the hero from the top. Scrolling all the way back would replay every pinned section in reverse.
const topWipe = BlockWipe.create({ color: "navy", seed: 5 });
let toTop = null;
document.getElementById("backToTop").addEventListener("click", () => {
    if (toTop) return;
    const jump = () => lenis.scrollTo(0, { immediate: true, force: true });
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return jump();
    lenis.stop();
    toTop = gsap
        .timeline({ onComplete: () => (toTop = null) })
        .fromTo(topWipe, { progress: 0 }, { progress: BlockWipe.SWAP, duration: 1.1, ease: "none" })
        .add(() => {
            lenis.start();
            jump();
            ScrollTrigger.update();
        })
        // A beat under full cover while the top of the page draws.
        .to(topWipe, { progress: 0, duration: 0.9, ease: "none" }, "+=0.25");
});

// Scrollbar: hidden on the hero and the page end, light-coloured over the dark sections.
function updateScrollbarTheme() {
    if (!wipesReady) return;
    const covered = (wipe) => wipe.progress >= BlockWipe.SWAP;
    scrollBarTrack.classList.toggle("invisible", !covered(heroWipe) || covered(endWipe));
    scrollBarTrack.classList.toggle("light", covered(galleryWipe) && !covered(teamWipe));
}
wipesReady = true;
updateScrollbarTheme();

window.addEventListener("scroll", function () {
    updateScrollbar();
    updateStatements();

    // Hide scrollbar when not scrolling
    setTimeout(() => {
        scrollBarTrack.style.opacity = lenis?.actualScroll === lenis?.targetScroll ? "0" : "1";
    }, 200);
});

// Gsap Stuff -- ParallelXL
gsap.registerPlugin(ScrollTrigger);

// Scroll to reveal for the modSection Intro Heading
Array.from(headingEl.children).forEach((element) => {
    gsap.to(element, {
        opacity: 1,
        scrollTrigger: {
            trigger: element,
            start: "top 93%",
            end: "bottom 72%",
            scrub: true,
        },
    });
});

// --------- Mod Section ---------

const parentDiv = document.querySelector(".parallaxHeadings");

let modTl = gsap.timeline({
    scrollTrigger: {
        trigger: ".modSection",
        start: "top top",
        end: () => `+=${7200 + WIPE_LENGTH * window.innerHeight}`,
        invalidateOnRefresh: true,
        pin: true,
        scrub: 0.1,
    },
});

const animations = {
    opacity: { opacity: 1, duration: 1.2, ease: "power1.in" },
    fontSize: { fontSize: "1.6vw", duration: 10, ease: "power1.in" },

    hideHeading: { y: "-100%", duration: "2.3" },
    showHeading: { y: "100%", duration: "2.3" },

    toTopLeft: { width: "38vw", height: "42vw", top: "0%", left: "0%", x: "-100%", y: "-100%", duration: 10, ease: "power1.in" },
    toTopRight: { width: "38vw", height: "42vw", top: "0%", left: "100%", y: "-100%", duration: 10, ease: "power1.in" },
    toBottomRight: { width: "38vw", height: "42vw", top: "100%", left: "100%", duration: 10, ease: "power1.in" },
    toBottomLeft: { width: "38vw", height: "42vw", top: "100%", left: "0%", x: "-100%", duration: 10, ease: "power1.in" },
};

setTimeout(() => {
    modTl
        .add(() => {
            gsap.set("body", { background: "#0e0d0d" });
        })
        .from(".heading1", animations.showHeading)

        .to(".modBox1", animations.opacity)
        .to(".modBox1 h1", animations.fontSize, "<")
        .to(".modBox1", animations.toTopLeft, "<")

        .to(".modBox2", animations.opacity, ">-7")
        .to(".modBox2 h1", animations.fontSize, "<")
        .to(".modBox2", animations.toTopRight, "<")

        .to(".modBox3", animations.opacity, ">-5")
        .to(".modBox3 h1", animations.fontSize, "<")
        .to(".modBox3", animations.toBottomRight, "<")

        .to(".heading1", animations.hideHeading)
        .from(".heading2", animations.showHeading, "<+0.4")

        .to(".modBox4", animations.opacity, ">-4")
        .to(".modBox4 h1", animations.fontSize, "<")
        .to(".modBox4", animations.toBottomLeft, "<")

        .to(".modBox5", animations.opacity, ">-5")
        .to(".modBox5 h1", animations.fontSize, "<")
        .to(".modBox5", animations.toTopLeft, "<")

        .to(".modBox6", animations.opacity, ">-7")
        .to(".modBox6 h1", animations.fontSize, "<")
        .to(".modBox6", animations.toTopRight, "<")

        .to(".heading2", animations.hideHeading)
        .from(".heading3", animations.showHeading, "<+0.4")

        .to(".modBox7", animations.opacity, ">-4")
        .to(".modBox7 h1", animations.fontSize, "<")
        .to(".modBox7", animations.toBottomRight, "<")

        .to(".modBox8", animations.opacity, ">-5")
        .to(".modBox8 h1", animations.fontSize, "<")
        .to(".modBox8", animations.toBottomLeft, "<")

        .to(".modBox9", animations.opacity, ">-5")
        .to(".modBox9 h1", animations.fontSize, "<")
        .to(".modBox9", animations.toTopLeft, "<")

        .to(".heading3", animations.hideHeading);

    // Off-white blocks build over the end of the mods section (transition 3).
    const wipeDuration = (modTl.duration() * WIPE_LENGTH * window.innerHeight) / 7200;
    modTl.to(teamWipe, { progress: 1, duration: wipeDuration, ease: "none" });
}, 1000);

// --------- CUSTOM SCROLLBAR ---------
// Update the thumb according to page scroll progress
function updateScrollbar() {
    const scrollPercentage = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
    scrollThumb.style.top = `${scrollPercentage}%`;
    scrollThumb.style.transform = `translateY(-${scrollPercentage}%)`;
}


// ---------
// --------- TEAM SECTION TRANSITION
// ---------

let tl = gsap.timeline({
    scrollTrigger: {
        trigger: ".team-section",
        start: "top top",
        end: () => `+=${5500 + WIPE_LENGTH * window.innerHeight}`,
        invalidateOnRefresh: true,
        pin: true,
        scrub: 0.1,
    },
});

gsap.set(".tImg1", { x: "0vw", y: "100%" });
gsap.set(".tImg2", { x: "33.3333vw", y: "100%" });
gsap.set(".tImg3", { x: "66.666vw", y: "100%" });

setTimeout(() => {
    tl.from(".team-section", { y: "100px", duration: 0.1 });
    // Phase 1
    tl.to(".tImg1", { y: "0%", duration: 4 }, "0")
        .to(".tImg2", { y: "0%", duration: 3.3 }, "0.7")
        .to(".tImg3", { y: "0%", duration: 2.7 }, "1.3")
        .set(".teamRight", { opacity: 1 }, "4");

    // Phase 2
    tl.to(".tImg1", { x: "-80%", duration: 2.7 }, "4")
        .to(".tImg2", { x: "0%", duration: 3.1 }, "4")
        .to(".tImg3", { x: "0%", duration: 3.9 }, "4")
        .from(".TeamTitle", { y: "100%", duration: 2.2 }, "4.5")
        .from([".teamDetailsContainer", ".teamNav"], { opacity: "0", duration: 1 }, ">");

    // Comments SECTION TRANSITION
    tl.to({}, { duration: 0.6 })
        .addLabel("CT")
        .to(".teamRight", { y: "-120%", duration: 4 }, "CT2")
        .to(".teamLeft", { y: "-60%", duration: 4 }, "CT2")
        .to(".CTImgContainer", { scaleY: "1.02", duration: 1 }, "CT2")
        .to(".CTsection", { top: "0", duration: 4 }, "CT2")
        .add(() => {
            lenis.scrollTo(0, 15000);
            lenis.stop();
            document.querySelector(".CTImgContainer").classList.toggle("fullScreen");
            document.getElementById("seeYouText").classList.toggle("fullScreen");
            setTimeout(() => {
                lenis.start();
            }, 1050);
        }, ">")
        .set(".teamLeft", { opacity: 0 })
        .to({}, { duration: 0.5 });

    // Off-white blocks build over "Stay Epic" and lead into the page end (transition 4).
    const wipeDuration = (tl.duration() * WIPE_LENGTH * window.innerHeight) / 5500;
    tl.to(endWipe, { progress: 1, duration: wipeDuration, ease: "none" });
}, 1000);
