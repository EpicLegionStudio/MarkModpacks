import SmoothScroll from "./smoothscroll.js";

function init() {
  new SmoothScroll(document, 80, 12);
  if (window.scrollY > document.getElementById("banner").offsetHeight * 3.5) {
    let midTextContainer = document.querySelector(".midTextContainer");
    midTextContainer.style.position = "absolute";
    midTextContainer.style.top = `${
      document.getElementById("banner").offsetHeight * 3.5
    }px`;
    document.getElementById("MidText").style.transform = "translateY(-120vh)";
    document.getElementById("MidText2").style.transform = "translateY(-100vh)";
    document.getElementById("MidText2").style.top = "50%";
  }
  document.querySelector(".viewMoreAndProfile").style.top = 0;
}

window.onload = init;

document.addEventListener("DOMContentLoaded", function () {
  let mainTitle = document.querySelector(".mainTitle");
  let mainTitle2 = document.querySelector(".mainTitle2");
  let mainTitle3 = document.querySelector(".mainTitle3");
  mainTitle.classList.add("reveal");
  mainTitle2.classList.add("reveal");
  mainTitle3.classList.add("reveal");
});

window.addEventListener(
  "keydown",
  function (e) {
    if (
      ["Space", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].indexOf(
        e.code
      ) > -1
    ) {
      // e.preventDefault();
    }
  },
  false
);

let delayInMilliseconds = 750;

const el = document.querySelector(".mainTitle3");
setInterval(() => {
  const opacity = parseFloat(el.style.opacity);
  el.style.opacity = opacity === 0 ? 1 : 0;
}, delayInMilliseconds);
