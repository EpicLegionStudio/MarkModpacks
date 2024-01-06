function init() {
    const lenis = new Lenis({
        duration: 2.25,
    });

    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
    imageContainer.classList.remove("transition3C");
}

window.onload = init;

window.addEventListener(
    "keydown",
    (e) => {
        if (
            [
                "Space",
                "ArrowUp",
                "ArrowDown",
                "ArrowLeft",
                "ArrowRight",
            ].indexOf(e.code) > -1
        ) {
            e.preventDefault();
        }
    },
    false
);
