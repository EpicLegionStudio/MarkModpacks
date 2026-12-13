// Modpack gallery: the packs from data/modpacks.json listed down the left, the current one opened
// to show its description, and a pile of its five pictures on the right, turned this way and that
// like a stack of photos.
//
// Nobody has to go through every pack: hovering a pack in the list peeks at its pile, and clicking
// it picks it (its description opens). Changing pack, the old pile drops away to reveal the new
// one. On the pile the cursor turns into an arrow on either half; clicking (or the arrow keys, or a
// swipe) shuffles the pile that way to the next or previous picture.

// Screens of scrolling the gallery stays put for before the black blocks come (see galleryWipe in
// scrollevents.js): a moment to take it in, not a step per pack.
const GALLERY_HOLD = 0.6;
const PICTURES = 5;

// Where each picture sits in the pile, from the top one down: offset and turn, and how much
// darker it is.
const SLOTS = [
    "none",
    "translate(-2.4%, 2.8%) rotate(-2.6deg)",
    "translate(2.6%, 1.6%) rotate(2.1deg)",
    "translate(-0.8%, -2.4%) rotate(1.2deg)",
    "translate(1.2%, 3.8%) rotate(-1.4deg)",
];
const SHADE = [1, 0.9, 0.84, 0.78, 0.72];

const SHUFFLE_MS = 320; // a picture sliding out of the pile, before it goes back in
const SHUFFLE_OUT = 0.24; // how far out it slides, as a share of the picture width
const FADE_MS = 260; // the old pile fading out when you switch packs
const PREVIEW_DELAY = 90; // ms the cursor rests on a pack before its pile shows
const EASE_OUT = "cubic-bezier(0.33, 1, 0.68, 1)";

const galleryPin = document.getElementById("galleryPin");
const packList = document.getElementById("packList");
const packPiles = document.getElementById("packPiles");
const packSegments = document.getElementById("packSegments");
const packCounter = document.getElementById("packCounter");

let packs = [];
let items = []; // the list: { el, line, button }
let piles = []; // { el, images, current }
let segments = [];
let selected = 0; // the pack picked in the list
let preview = null; // the pack being hovered in the list, if any
let shownPack = -1; // the pack whose pile is on top
let sliding = false;

function galleryHold() {
    return GALLERY_HOLD;
}

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const twoDigits = (n) => String(n).padStart(2, "0");

function make(tag, className, parent) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    parent?.append(el);
    return el;
}

// ---------- Building ----------

function build() {
    packs.forEach((pack, i) => {
        // The list entry.
        const el = make("div", "packItem", packList);
        el.setAttribute("role", "listitem");
        const line = make("i", "packLine", el);
        const button = make("button", "packName", el);
        button.type = "button";
        button.setAttribute("aria-controls", `packMore${i}`);
        make("span", "packTitle", button).textContent = pack.title;
        make("span", "packNum", button).textContent = twoDigits(i + 1);
        const more = make("div", "packMore", el);
        more.id = `packMore${i}`;
        make("p", "packSummary", make("div", "", more)).textContent = pack.summary;
        button.addEventListener("click", () => selectPack(i));
        el.addEventListener("pointermove", (e) => e.pointerType === "mouse" && schedulePreview(i));
        items.push({ el, line, button });

        // The pile. The first pack's top three pictures load straight away (the loading screen
        // waits for them); the rest wait until the page has loaded.
        const pileEl = make("div", "packPile", packPiles);
        pileEl.style.visibility = "hidden";
        const images = Array.from({ length: PICTURES }, (_, n) => {
            const img = make("img", "", pileEl);
            img.alt = `${pack.title} screenshot ${n + 1}`;
            img.draggable = false;
            img.decoding = "async";
            const src = `images/${pack.prefix}${n + 1}.webp`;
            if (n < 3 && piles.length === 0) img.src = src;
            else img.dataset.src = src;
            return img;
        });
        const pile = { el: pileEl, images, current: 0 };
        piles.push(pile);
        placeAll(pile);
        pileEl.addEventListener("pointermove", (e) => {
            const r = pileEl.getBoundingClientRect();
            pileEl.dataset.side = e.clientX - r.left < r.width / 2 ? "left" : "right";
        });
        pileEl.addEventListener("click", () => changePicture(pileEl.dataset.side === "left" ? -1 : 1));
    });
    packList.addEventListener("pointerleave", clearPreview);
    segments = Array.from({ length: PICTURES }, () => make("i", "", packSegments));
}

// ---------- The pile ----------

function slotOf(pile, n) {
    return (n - pile.current + PICTURES) % PICTURES;
}

function place(pile, img) {
    const slot = slotOf(pile, pile.images.indexOf(img));
    img.style.transform = SLOTS[slot];
    img.style.filter = slot ? `brightness(${SHADE[slot]})` : "";
    img.style.zIndex = String(10 - slot);
}

function placeAll(pile) {
    pile.images.forEach((img) => place(pile, img));
}

// Puts a pack's pile on top. The old pile fades out where it is, over the new one: nothing
// moves, so peeking down the list stays calm.
function showPack(index) {
    if (index === shownPack || !piles[index]) return;
    const leaving = shownPack === -1 ? null : piles[shownPack];
    const next = piles[index];

    piles.forEach((pile) => {
        if (pile === next || pile === leaving) return;
        pile.el.getAnimations().forEach((a) => a.cancel());
        pile.el.style.visibility = "hidden";
        pile.el.classList.remove("shown");
    });

    next.el.getAnimations().forEach((a) => a.cancel());
    next.el.style.visibility = "";
    next.el.style.zIndex = "1";
    next.el.classList.add("shown");
    placeAll(next);

    if (leaving) {
        leaving.el.classList.remove("shown");
        leaving.el.style.zIndex = "2";
        leaving.el.getAnimations().forEach((a) => a.cancel());
        const fade = leaving.el.animate([{ opacity: 1 }, { opacity: 0 }], {
            duration: FADE_MS,
            easing: EASE_OUT,
            fill: "forwards",
        });
        fade.finished.then(
            () => {
                if (piles[shownPack] === leaving) return;
                leaving.el.style.visibility = "hidden";
                fade.cancel();
            },
            () => {}
        );
    }
    shownPack = index;
    updateCounter();
}

function updateCounter() {
    const pile = piles[shownPack];
    if (!pile) return;
    segments.forEach((s, n) => s.classList.toggle("on", n <= pile.current));
    packCounter.innerHTML = `${twoDigits(pile.current + 1)} <span>/ ${twoDigits(PICTURES)}</span>`;
}

// How far (px, signed) a picture slides out of the pile: the same both ways, so the shuffles
// mirror each other, and short enough on the left that it never covers the list.
function shuffleDistance(dir) {
    const pile = packPiles.getBoundingClientRect();
    const room = pile.left - packList.getBoundingClientRect().right - pile.height * 0.12; // the turn swings a corner out
    return dir * clamp(room, pile.width * 0.08, pile.width * SHUFFLE_OUT);
}

// Shows the picture `step` along (+1 next, -1 previous) with a shuffle towards `dir` (+1 right,
// -1 left): the top picture slides out that way, turning a little, and tucks back under the pile,
// revealing the new top picture as it goes. The two directions are mirror images. Going back, the
// previous picture is the one revealed (it moves up from the bottom, unseen under the top one)
// and the old top tucks in just under it.
function changePicture(step, dir = step) {
    const pile = piles[shownPack];
    if (!pile || sliding) return;
    sliding = true;
    const mover = pile.images[pile.current];
    pile.current = (pile.current + step + PICTURES) % PICTURES;
    const apex = `translate(${shuffleDistance(dir)}px, -2%) rotate(${dir * 5}deg)`;
    mover.style.zIndex = "20";
    const out = mover.animate([{ transform: "none" }, { transform: apex }], { duration: SHUFFLE_MS, easing: EASE_OUT, fill: "forwards" });
    pile.images.forEach((img) => img !== mover && place(pile, img));
    updateCounter();
    out.finished.then(
        () => {
            // Hold the turning point in style, drop under the new top picture, and let the
            // transition carry it into its new place in the pile.
            mover.style.transition = "none";
            mover.style.transform = apex;
            out.cancel();
            void mover.offsetWidth;
            mover.style.transition = "";
            place(pile, mover);
            setTimeout(() => (sliding = false), 200);
        },
        () => {
            place(pile, mover);
            sliding = false;
        }
    );
}

// ---------- The list ----------

function updateList() {
    items.forEach(({ el, button }, i) => {
        el.classList.toggle("open", i === selected);
        el.classList.toggle("previewed", i === preview);
        button.setAttribute("aria-expanded", String(i === selected));
    });
    packList.classList.toggle("previewing", preview !== null && preview !== selected);
}

let previewTimer = 0;
let pendingPreview = null;
function schedulePreview(i) {
    if (i === pendingPreview) return;
    pendingPreview = i;
    clearTimeout(previewTimer);
    previewTimer = setTimeout(() => {
        preview = i === selected ? null : i;
        showPack(i);
        updateList();
    }, PREVIEW_DELAY);
}

// Leaving the list goes back to the picked pack.
function clearPreview() {
    clearTimeout(previewTimer);
    pendingPreview = null;
    if (preview === null) return;
    preview = null;
    showPack(selected);
    updateList();
}

function selectPack(i) {
    clearTimeout(previewTimer);
    pendingPreview = i;
    preview = null;
    selected = i;
    showPack(i);
    updateList();
}

// The arrow keys page through pictures while the gallery is on screen (and not yet covered by
// the black blocks).
function galleryActive() {
    const r = galleryPin.getBoundingClientRect();
    const mid = window.innerHeight / 2;
    return r.top <= mid && r.bottom >= mid && !document.getElementById("galleryStage").classList.contains("wipeCovered");
}

document.addEventListener("keydown", (e) => {
    if (!galleryActive() || (e.key !== "ArrowLeft" && e.key !== "ArrowRight")) return;
    changePicture(e.key === "ArrowLeft" ? -1 : 1);
});

// Swipe on touch screens: swiping left shows the next picture, and the picture follows the finger.
let swipeX = null;
packPiles.addEventListener("pointerdown", (e) => e.pointerType !== "mouse" && (swipeX = e.clientX));
packPiles.addEventListener("pointerup", (e) => {
    if (swipeX === null) return;
    const dx = e.clientX - swipeX;
    swipeX = null;
    if (Math.abs(dx) > 40) changePicture(dx < 0 ? 1 : -1, Math.sign(dx));
});

// ---------- Start ----------

// The loading screen waits for the list and the first pack's pictures (see Loader in init.js).
Loader.track(
    fetch("data/modpacks.json")
        .then((res) => res.json())
        .then((data) => {
            packs = data;
            build();
            showPack(selected);
            updateList();
            piles[0]?.images.forEach((img) => img.src && Loader.trackImage(img));
        })
        .catch((err) => console.error("Could not load data/modpacks.json", err))
);

// Once the page is in, load the rest of the pictures (whichever comes last: the page or the
// list), and measure again with the real fonts.
function loadRest() {
    if (document.readyState !== "complete") return;
    piles.forEach(({ images }) =>
        images.forEach((img) => {
            if (!img.dataset.src) return;
            img.src = img.dataset.src;
            delete img.dataset.src;
        })
    );
}
document.addEventListener("loaded", loadRest); // the loading screen has gone
window.addEventListener("load", () => {
    loadRest();
    document.fonts.ready.then(() => ScrollTrigger.refresh()); // headings in the real fonts can change the page height
    ScrollTrigger.refresh();
});
