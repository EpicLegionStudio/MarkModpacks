function init() {
    window.scrollTo(0, 0);
    const lenis = new Lenis({
        duration: 2.25,
    });

    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
    document.querySelector(".loadingScreen").classList.add("hideLoader");
    const mainTitle = document.querySelector(".main-title");
    const mainTitle2 = document.querySelector(".sub-title");
    const mainTitle3 = document.querySelector(".mainTitle3");
    const imageContainer = document.querySelector(".imageContainer");
    const midText = document.getElementById("MidText");
    const midText2 = document.getElementById("MidText2");
    const midTextContainer = document.querySelector(".midTextContainer");
    mainTitle.classList.add("reveal");
    mainTitle2.classList.add("reveal");
    mainTitle3.classList.add("reveal");
    imageContainer.classList.remove("transition3C");
    imageContainer.style.top = "";
    imageContainer.style.left = "";
    imageContainer.style.width = "";
    imageContainer.style.height = "";
    imageContainer.style.borderRadius = "";
    midTextContainer.style.position = "fixed";
    midTextContainer.style.top = 0;
    midText2.style.transform = "translateY(100vh)";
    midText2.style.top = "100vh";
    midText.style.top = "50%";
    midText.style.transform = "translateY(-50%)";
    document.querySelector(".viewMoreAndProfile").style.top = 0;
    document.querySelector(".secondContainer").style.position = "fixed";
    document.querySelector(".secondContainerNavContainer").style.position = "fixed";

    let delayInMilliseconds = 750;
    const el = document.querySelector(".mainTitle3");
    setInterval(() => {
        const opacity = parseFloat(el.style.opacity);
        el.style.opacity = opacity === 0 ? 1 : 0;
    }, delayInMilliseconds);
}

export { init };

window.addEventListener(
    "keydown",
    (e) => {
        if (["Space", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].indexOf(e.code) > -1) {
            e.preventDefault();
        }
    },
    false
);