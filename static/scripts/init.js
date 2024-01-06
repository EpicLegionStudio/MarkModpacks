function init() {
    const lenis = new Lenis({
        duration: 2.25,
    });

    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
    let imageContainer = document.querySelector(".imageContainer");
    imageContainer.classList.remove("transition3C");
    // var scrollpos = localStorage.getItem("scrollpos");
    lenis.scrollTo(0);

    let delayInMilliseconds = 750;
    const el = document.querySelector(".mainTitle3");
    setInterval(() => {
        const opacity = parseFloat(el.style.opacity);
        el.style.opacity = opacity === 0 ? 1 : 0;
    }, delayInMilliseconds);
}

window.onload = init;

// window.onbeforeunload = function () {
//     localStorage.setItem("scrollpos", window.scrollY);
// };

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
