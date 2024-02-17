const secondContainer = document.querySelector(".secondContainer");
const midTextContainer = document.querySelector(".midTextContainer");

const headingEl = document.querySelector(".introHeading");
const scrollThumb = document.querySelector(".scrollBarThumb");
const scrollBarTrack = document.querySelector(".scrollBarTrack");

window.addEventListener("scroll", function () {
    let scrollPosition = window.scrollY;
    let banner = document.getElementById("banner");
    let bannerHeight = banner.offsetHeight;
    let roundedValue = Math.round(lenis?.actualScroll);

    updateScrollbar();

    // Hide scrollbar when not scrolling
    function scrollBarToggle() {
        if (roundedValue === lenis?.targetScroll) {
            scrollBarTrack.style.opacity = "0";
        } else {
            scrollBarTrack.style.opacity = "1";
        }
    }
    setTimeout(scrollBarToggle, 100);

    const secondContainerNav = document.querySelector(".secondContainerNavContainer");
    const midText = document.getElementById("MidText");
    const midText2 = document.getElementById("MidText2");
    const secondContainerElements = [document.querySelector(".leftSecondContainer"), document.querySelector(".rightSecondContainer")];
    const pagination = document.querySelector(".pagination");
    const imageGallery = document.getElementById("ImageGallery");

    if (scrollPosition < bannerHeight / 2) {
        banner.style.scale = 1 - scrollPosition / bannerHeight / 20;
    } else {
        banner.style.scale = 1 - 1 / 40;
    }

    if (scrollPosition < bannerHeight) {
        midText.style.top = `${100 - ((scrollPosition - bannerHeight / 2) / bannerHeight) * 100}%`;
        banner.style.backgroundPositionY = `${80 - (scrollPosition / bannerHeight) * 225}%`;
        banner.style.borderRadius = `${(scrollPosition / bannerHeight) * 5}vw`;
        midText.innerHTML = "IMMERSE YOURSELF IN A WORLD OF ENDLESS MODS.";
    } else if (scrollPosition < bannerHeight * 2) {
        midText.style.transform = "translateY(-50%)";
        midText2.style.transform = "translateY(100vh)";
        let text = midText.textContent.split("");
        let n = Math.floor(((scrollPosition - bannerHeight) / bannerHeight) * (text.length + 1));
        for (let i = 0; i < text.length; i++) {
            if (i < n) {
                text[i] = '<span class="highlight">' + text[i] + "</span>";
            }
        }
        midText.innerHTML = text.join("");
    } else if (scrollPosition < bannerHeight * 3.5) {
        midText.style.transform = "translateY(-120vh)";
        if (scrollPosition < bannerHeight * 2.5) {
            midText2.style.top = `${100 - ((scrollPosition - bannerHeight * 2) / bannerHeight) * 100}%`;
            midText2.style.transform = "translateY(-150%)";
            midText2.innerHTML = "WHERE EVERY BLOCK TELLS A STORY.";
        } else {
            midText2.style.transform = "translateY(-150%)";
            let text2 = midText2.textContent.split("");
            n = Math.floor(((scrollPosition - bannerHeight * 2.5) / bannerHeight) * (text2.length + 1));
            for (let i = 0; i < text2.length; i++) {
                if (i < n) {
                    text2[i] = '<span class="highlight">' + text2[i] + "</span>";
                }
            }
            midText2.innerHTML = text2.join("");
        }
        secondContainerElements.forEach(function (element) {
            element.style.top = "10%";
            element.style.opacity = "0";
        });
        if (midTextContainer.style.position !== "fixed") {
            midTextContainer.style.position = "fixed";
            midTextContainer.style.top = "0";
        }
    } else if (scrollPosition < bannerHeight * 4.5) {
        scrollBarTrack.classList.remove("light");

        if (midTextContainer.style.position !== "absolute") {
            midText2.style.transform = "translateY(-100vh)";
            midTextContainer.style.position = "absolute";
            midTextContainer.style.top = `${bannerHeight * 3.5}px`;
        }
        let scrollPercent = (scrollPosition - bannerHeight * 3.5) / (bannerHeight * 4.5 - bannerHeight * 3.5);
        scrollPercent = Math.min(1, Math.max(0, scrollPercent));
        secondContainerElements.forEach(function (element) {
            element.style.top = `${10 - scrollPercent * (10 - 0)}%`;
            element.style.opacity = `${0 - scrollPercent * (0 - 1)}`;
        });
        if (scrollPosition >= bannerHeight * 4) {
            scrollPercent = (scrollPosition - bannerHeight * 4) / (bannerHeight * 4.5 - bannerHeight * 4);
            secondContainerNav.style.top = `${-12.5 - scrollPercent * (-12.5 - 0)}vh`;
        } else {
            secondContainerNav.style.top = "-12.5vh";
        }
        let thirdContainerTransition = document.getElementById("thirdcontainer-transition");
        thirdContainerTransition.style.transform = `translateY(100%)`;
    } else if (scrollPosition < bannerHeight * 5) {
        scrollBarTrack.classList.add("light");

        secondContainerElements.forEach(function (element) {
            element.style.top = "0%";
            element.style.opacity = "1";
        });
        imageContainer.style.width = "";
        imageContainer.style.height = "";
        imageContainer.style.left = "";
        imageContainer.style.top = "";
        imageContainer.style.borderRadius = "";
        imageContainer.classList.remove("transition3C");
        imageGallery.classList.remove("preTransition3C");
        secondContainerNav.style.top = "0vh";
        let thirdContainerTransition = document.getElementById("thirdcontainer-transition");
        thirdContainerTransition.style.transform = `translateY(100%)`;
    } else if (scrollPosition < bannerHeight * 6.5) {
        secondContainer.style.position = "fixed";
        secondContainerNav.style.position = "fixed";
        if (scrollPosition >= bannerHeight * 5.5) {
            if (document.querySelector(".titleTabSelected") === null) {
                imageGallery.classList.add("preTransition3C");
                let scrollPercent = (scrollPosition - bannerHeight * 5.5) / (bannerHeight * 6 - bannerHeight * 5.5);
                let width = window.innerWidth > 0 ? window.innerWidth : screen.width;
                scrollPercent = Math.min(1, Math.max(0, scrollPercent));
                let thirdContainerTransition = document.getElementById("thirdcontainer-transition");
                thirdContainerTransition.style.transform = `translateY(${100 - scrollPercent * (100 + 10)}%)`;
                pagination.classList.add("changeModpack");
                if (scrollPosition >= bannerHeight * 5.75) {
                    imageContainer.classList.add("transition3C");
                    scrollPercent = (scrollPosition - bannerHeight * 5.75) / (bannerHeight * 6.5 - bannerHeight * 5.75);
                    scrollPercent = Math.min(1, Math.max(0, scrollPercent));
                    if (width > 767) {
                        imageContainer.style.width = `${42.5 + scrollPercent * (100 - 42.5)}vw`;
                        imageContainer.style.height = `${74.375 + scrollPercent * (100 - 74.375)}vh`;
                        imageContainer.style.left = `${3.75 + scrollPercent * (-50 - 3.75)}vw`;
                        imageContainer.style.top = `${6.5625 + scrollPercent * (-12.5 - 6.5625)}vh`;
                    } else {
                        //template: ${start} + ${scrollPercent} * (${end} - ${start})
                        imageContainer.style.height = `${(87.5 / 2) * 0.85 + scrollPercent * (100 - (87.5 / 2) * 0.85)}lvh`;
                        imageContainer.style.width = `${85 + scrollPercent * (100 - 85)}lvw`;
                        imageContainer.style.left = `${7.5 + scrollPercent * (0 - 7.5)}lvw`;
                        imageContainer.style.top = `${0 + scrollPercent * (-(12.5 + 87.5 * 0.5) - 0)}lvh`;
                    }
                    imageContainer.style.borderRadius = `${1.75 - scrollPercent * (1.75 - 0)}vw`;
                    secondContainerElements[0].style.filter = `blur(${scrollPercent * 5}px)`;
                    secondContainerNav.style.filter = `blur(${scrollPercent * 5}px)`;
                } else {
                    imageContainer.classList.remove("transition3C");
                    imageContainer.style.width = "";
                    imageContainer.style.height = "";
                    imageContainer.style.left = "";
                    imageContainer.style.top = "";
                    secondContainerElements[0].style.filter = `blur(0px)`;
                    secondContainerNav.style.filter = `blur(0px)`;
                }
            }
        } else {
            let thirdContainerTransition = document.getElementById("thirdcontainer-transition");
            thirdContainerTransition.style.transform = `translateY(100%)`;
            if (scrollPosition >= bannerHeight * 5.4) {
                pagination.classList.remove("changeModpack");
            }
            secondContainerElements[0].style.filter = `blur(0px)`;
            secondContainerNav.style.filter = `blur(0px)`;
            imageGallery.classList.remove("preTransition3C");
        }
    } else if (scrollPosition < bannerHeight * 12.5) {
        let thirdContainerTransition = document.getElementById("thirdcontainer-transition");
        secondContainer.style.position = "absolute";
        secondContainerNav.style.position = "absolute";
        if (document.querySelector(".titleTabSelected") === null) {
            thirdContainerTransition.style.transform = `translateY(-10%)`;
            secondContainerElements[0].style.filter = `blur(5px)`;
            secondContainerNav.style.filter = `blur(5px)`;
        }
    }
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
const words = [
    ["EXPLORE", "NEW", "DIMENSIONS"],
    ["CONQUER", "POWERFUL", "BOSSES"],
    ["REDEFINE", "YOUR", "EXPERIENCE"],
    ["", "", ""],
];

const showNextHeading = (number) => {
    // Hide the current heading
    Array.from(parentDiv.children)?.forEach((oldHeading) => {
        oldHeading.classList.add("hide");
        oldHeading.classList.remove("show");
        setTimeout(() => {
            oldHeading.remove();
        }, 2000);
    });

    // Show new heading
    let newHeading = document.createElement("h1");
    // Loop through the array and create a div for each word
    words[number].forEach((word) => {
        let div = document.createElement("div");
        div.textContent = word;
        newHeading.appendChild(div);
    });
    parentDiv.appendChild(newHeading);
    setTimeout(() => {
        newHeading.classList.add("show");
    }, 100);
};

let modTl = gsap.timeline({
    scrollTrigger: {
        trigger: ".modSection",
        start: "top top",
        end: "+=3500px",
        pin: true,
        scrub: 0.1,
    },
});

setTimeout(() => {
    modTl.add(() => {
        if (lenis.direction === "-1") {
            showNextHeading(3);
        }
        showNextHeading(0);
    });
    modTl.to(".modBox1", { opacity: 1, duration: "2" });
    modTl.to(".modBox1", { scale: "2.3", top: "-40vh", left: "-20vw", duration: "10" }, "<");

    modTl.to(".modBox2", { opacity: 1, duration: "2" }, ">-8");
    modTl.to(".modBox2", { scale: "2.3", top: "-100vh", left: "110vw", duration: "10" }, "<");

    modTl.to(".modBox3", { opacity: 1, duration: "2" }, ">-8");
    modTl.to(".modBox3", { scale: "2.3", top: "110vh", left: "125vw", duration: "11" }, "<");

    modTl.add(() => {
        showNextHeading(1);
    });

    modTl.to(".modBox4", { opacity: 1, duration: "2" }, ">-2");
    modTl.to(".modBox4", { scale: "2.3", top: "100vh", left: "-20vw", duration: "10" }, "<");

    modTl.to(".modBox5", { opacity: 1, duration: "2" }, ">-7");
    modTl.to(".modBox5", { scale: "2.3", top: "-100vh", left: "-20vw", duration: "10" }, "<");

    modTl.to(".modBox6", { opacity: 1, duration: "2" }, ">-7");
    modTl.to(".modBox6", { scale: "2.3", top: "-100vh", left: "125vw", duration: "10" }, "<");

    modTl.add(() => {
        showNextHeading(2);
    });
    modTl.to(".modBox7", { opacity: 1, duration: "2" }, ">-2");
    modTl.to(".modBox7", { scale: "2.3", top: "110vh", left: "125vw", duration: "11" }, "<");

    modTl.to(".modBox8", { opacity: 1, duration: "2" }, ">-7");
    modTl.to(".modBox8", { scale: "2.3", top: "100vh", left: "-25vw", duration: "10" }, "<");

    modTl.to(".modBox9", { opacity: 1, duration: "2" }, ">-7");
    modTl.to(".modBox9", { scale: "2.3", top: "-25vh", left: "-25vw", duration: "10" }, "<");

    modTl.add(() => {
        showNextHeading(3);
    });
}, 1000);

// --------- CUSTOM SCROLLBAR ---------
// Update the thumb according to page scroll progress
function updateScrollbar() {
    const scrollPercentage = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
    scrollThumb.style.top = `${scrollPercentage}%`;
    scrollThumb.style.transform = `translateY(-${scrollPercentage}%)`;
}

// Make scrollbar visible only after the banner/hero section
gsap.to(scrollThumb, {
    scrollTrigger: {
        trigger: ".blankContainer",
        start: "top top",
        end: "max",
        scrub: true,
        onToggle: () => {
            scrollBarTrack.classList.toggle("invisible");
        },
    },
});

// ---------
// --------- TEAM SECTION TRANSITION
// ---------

const profileDot = document.getElementById("profilePaginationDot");

let tl = gsap.timeline({
    scrollTrigger: {
        trigger: ".team-section",
        start: "top top",
        end: "+=5500px",
        pin: true,
        scrub: 0.1,
    },
});

gsap.set(".tImg1", { x: "0vw", y: "100%" });
gsap.set(".tImg2", { x: "33.3333vw", y: "100%" });
gsap.set(".tImg3", { x: "66.666vw", y: "100%" });

setTimeout(() => {
    // Phase 1
    tl.to(".tImg1", { y: "0%", duration: 4 }, "0");
    tl.to(".tImg2", { y: "0%", duration: 3.3 }, "0.7");
    tl.to(".tImg3", { y: "0%", duration: 2.7 }, "1.3");

    tl.add(() => {
        scrollBarTrack.classList.toggle("invisible");
        scrollBarTrack.classList.toggle("light");
    }, "1");
    tl.set(".teamRight", { opacity: 1 }, "4");

    // Phase 2
    tl.to(".tImg1", { x: "-80%", duration: 2.7 }, "4");
    tl.to(".tImg2", { x: "0%", duration: 3.1 }, "4");
    tl.to(".tImg3", { x: "0%", duration: 3.9 }, "4");

    tl.add(() => {
        scrollBarTrack.classList.toggle("invisible");
    }, "5");

    tl.to(".teamTransitionCover", { y: "100%", duration: 4 }, "5");

    tl.add(() => {
        profileDot.classList.toggle("hide");
        document.body.classList.toggle("bg-primary");
        document.querySelector(".team-section").classList.toggle("bg-primary");
    }, "7");

    // ---------
    // --------- Comments SECTION TRANSITION
    // ---------

    tl.to({}, { duration: 0.5 });
    tl.addLabel("CT");

    tl.to(".teamRight", { y: "-120%", duration: 4 }, "CT2");
    tl.to(".teamLeft", { y: "-60%", duration: 4 }, "CT2");
    tl.to(".CTImgContainer", { scaleY: "1.02", duration: 1 }, "CT2");
    tl.to(".CTsection", { top: "0", duration: 4 }, "CT2");

    tl.add(() => {
        lenis.scrollTo(0, 15000);
        lenis.stop();
        document.querySelector(".CTImgContainer").classList.toggle("fullScreen");
        document.getElementById("seeYouText").classList.toggle("fullScreen");

        setTimeout(() => {
            lenis.start();
        }, 1050);
    }, ">");
    tl.set(".teamLeft", { opacity: 0 });
    tl.to({}, { duration: 0.5 });
}, 1000);

let tl2 = gsap.timeline({
    scrollTrigger: {
        trigger: ".commentSection",
        start: "top bottom",
        end: "top top",
        scrub: 0.1,
    },
});

tl2.to(".CTImgContainer", { borderRadius: "0 0 4vw 4vw", scale: 0.96 });
tl2.to(".CTImgSlow", { y: "25%" }, "<");
tl2.to("#seeYouText", { y: "20%" }, "<");
