// The cursor: a filled square that flips the colours under it (difference blending), so it shows
// dark on the off-white parts of the page and light on the navy and black ones. It sits exactly on
// the pointer, with no trailing. Over anything you can click it grows; over the modpack picture
// pile it turns into an arrow pointing the way the picture will go.
//
// Only for a mouse or trackpad. Without this script the CSS cursors in static.css still apply.

(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const CLICKABLE = "a, button, [onclick], label, select, .profilePictureContainer";

    const cursor = document.createElement("div");
    cursor.className = "cursor hidden";
    cursor.setAttribute("aria-hidden", "true");
    const shape = document.createElement("div");
    shape.className = "cursorShape";
    cursor.append(shape);
    document.body.append(cursor);
    document.documentElement.classList.add("hasCursor");

    let x = -100;
    let y = -100;
    let state = "";

    function stateFor(target) {
        if (!target || !(target instanceof Element)) return "default";
        if (document.documentElement.classList.contains("wishable")) return "pointer";
        const pile = target.closest(".packPile.shown");
        if (pile?.dataset.side) return pile.dataset.side; // "left" or "right"
        return target.closest(CLICKABLE) ? "pointer" : "default";
    }

    function setState(next) {
        if (next === state) return;
        state = next;
        cursor.dataset.state = next;
    }

    // Registered on window so it runs after the page's own pointermove handlers (the pile sets
    // which half you're on, the starfield whether you're over a shooting star).
    window.addEventListener("pointermove", (e) => {
        if (e.pointerType !== "mouse") return;
        x = e.clientX;
        y = e.clientY;
        cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        cursor.classList.remove("hidden");
        setState(stateFor(e.target));
    }, { passive: true });

    // Scrolling moves the page under a still pointer.
    window.addEventListener("scroll", () => {
        if (!cursor.classList.contains("hidden")) setState(stateFor(document.elementFromPoint(x, y)));
    }, { passive: true });

    document.documentElement.addEventListener("mouseleave", () => cursor.classList.add("hidden"));
    document.documentElement.addEventListener("mouseenter", () => cursor.classList.remove("hidden"));
    window.addEventListener("pointerdown", () => cursor.classList.add("pressed"));
    window.addEventListener("pointerup", () => cursor.classList.remove("pressed"));
    window.addEventListener("blur", () => cursor.classList.remove("pressed"));
})();
