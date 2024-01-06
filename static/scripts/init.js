function init() {
    const lenis = new Lenis({
        duration: 2.25,
    });

    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
<<<<<<< HEAD

    if (window.scrollY > document.getElementById("banner").offsetHeight * 3.5) {
        let midTextContainer = document.querySelector(".midTextContainer");
        midTextContainer.style.position = "absolute";
        midTextContainer.style.top = `${document.getElementById("banner").offsetHeight * 3.5}px`;
        document.getElementById("MidText").style.transform = "translateY(-120vh)";
        document.getElementById("MidText2").style.transform = "translateY(-100vh)";
        document.getElementById("MidText2").style.top = "50%";
    }

    let mainTitle = document.querySelector(".main-title");
    let mainTitle2 = document.querySelector(".sub-title");
    let mainTitle3 = document.querySelector(".mainTitle3");

=======
    let mainTitle = document.querySelector(".main-title");
    let mainTitle2 = document.querySelector(".sub-title");
    let mainTitle3 = document.querySelector(".mainTitle3");
    let imageContainer = document.querySelector(".imageContainer");
>>>>>>> 7e1357b5e01a9328d2e4ffbe754c828aae3339db
    mainTitle.classList.add("reveal");
    mainTitle2.classList.add("reveal");
    mainTitle3.classList.add("reveal");
    imageContainer.classList.remove("transition3C");
    document.querySelector(".viewMoreAndProfile").style.top = 0;
<<<<<<< HEAD
=======
    // var scrollpos = localStorage.getItem("scrollpos");
    lenis.scrollTo(0);

    let delayInMilliseconds = 750;
    const el = document.querySelector(".mainTitle3");
    setInterval(() => {
        const opacity = parseFloat(el.style.opacity);
        el.style.opacity = opacity === 0 ? 1 : 0;
    }, delayInMilliseconds);
>>>>>>> 7e1357b5e01a9328d2e4ffbe754c828aae3339db
}

window.onload = init;

<<<<<<< HEAD
=======
// window.onbeforeunload = function () {
//     localStorage.setItem("scrollpos", window.scrollY);
// };

>>>>>>> 7e1357b5e01a9328d2e4ffbe754c828aae3339db
window.addEventListener(
    "keydown",
    (e) => {
        if (["Space", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].indexOf(e.code) > -1) {
            e.preventDefault();
        }
    },
    false
);
