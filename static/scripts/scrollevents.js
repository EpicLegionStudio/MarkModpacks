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

    const secondContainerNav = document.querySelector(
        ".secondContainerNavContainer"
    );
    const midText = document.getElementById("MidText");
    const midText2 = document.getElementById("MidText2");
    const secondContainerElements = [
        document.querySelector(".leftSecondContainer"),
        document.querySelector(".rightSecondContainer"),
    ];
    const pagination = document.querySelector(".pagination");
    const imageGallery = document.getElementById("ImageGallery");

    if (scrollPosition < bannerHeight / 2) {
        banner.style.scale = 1 - scrollPosition / bannerHeight / 20;
    } else {
        banner.style.scale = 1 - 1 / 40;
    }

    if (scrollPosition < bannerHeight) {
        midText.style.top = `${
            100 - ((scrollPosition - bannerHeight / 2) / bannerHeight) * 100
        }%`;
        banner.style.backgroundPositionY = `${
            80 - (scrollPosition / bannerHeight) * 225
        }%`;
        banner.style.borderRadius = `${(scrollPosition / bannerHeight) * 5}vw`;
        midText.innerHTML = "IMMERSE YOURSELF IN A WORLD OF ENDLESS MODS.";
    } else if (scrollPosition < bannerHeight * 2) {
        midText.style.transform = "translateY(-50%)";
        midText2.style.transform = "translateY(100vh)";
        let text = midText.textContent.split("");
        let n = Math.floor(
            ((scrollPosition - bannerHeight) / bannerHeight) * (text.length + 1)
        );
        for (let i = 0; i < text.length; i++) {
            if (i < n) {
                text[i] = '<span class="highlight">' + text[i] + "</span>";
            }
        }
        midText.innerHTML = text.join("");
    } else if (scrollPosition < bannerHeight * 3.5) {
        midText.style.transform = "translateY(-120vh)";
        if (scrollPosition < bannerHeight * 2.5) {
            midText2.style.top = `${
                100 - ((scrollPosition - bannerHeight * 2) / bannerHeight) * 100
            }%`;
            midText2.style.transform = "translateY(-150%)";
            midText2.innerHTML = "WHERE EVERY BLOCK TELLS A STORY.";
        } else {
            midText2.style.transform = "translateY(-150%)";
            let text2 = midText2.textContent.split("");
            n = Math.floor(
                ((scrollPosition - bannerHeight * 2.5) / bannerHeight) *
                    (text2.length + 1)
            );
            for (let i = 0; i < text2.length; i++) {
                if (i < n) {
                    text2[i] =
                        '<span class="highlight">' + text2[i] + "</span>";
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
        let scrollPercent =
            (scrollPosition - bannerHeight * 3.5) /
            (bannerHeight * 4.5 - bannerHeight * 3.5);
        scrollPercent = Math.min(1, Math.max(0, scrollPercent));
        secondContainerElements.forEach(function (element) {
            element.style.top = `${10 - scrollPercent * (10 - 0)}%`;
            element.style.opacity = `${0 - scrollPercent * (0 - 1)}`;
        });
        if (scrollPosition >= bannerHeight * 4) {
            scrollPercent =
                (scrollPosition - bannerHeight * 4) /
                (bannerHeight * 4.5 - bannerHeight * 4);
            secondContainerNav.style.top = `${
                -12.5 - scrollPercent * (-12.5 - 0)
            }vh`;
        } else {
            secondContainerNav.style.top = "-12.5vh";
        }
        let thirdContainerTransition = document.getElementById(
            "thirdcontainer-transition"
        );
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
        let thirdContainerTransition = document.getElementById(
            "thirdcontainer-transition"
        );
        thirdContainerTransition.style.transform = `translateY(100%)`;
    } else if (scrollPosition < bannerHeight * 6.5) {
        secondContainer.style.position = "fixed";
        secondContainerNav.style.position = "fixed";
        if (scrollPosition >= bannerHeight * 5.5) {
            if (document.querySelector(".titleTabSelected") === null) {
                imageGallery.classList.add("preTransition3C");
                let scrollPercent =
                    (scrollPosition - bannerHeight * 5.5) /
                    (bannerHeight * 6 - bannerHeight * 5.5);
                let width =
                    window.innerWidth > 0 ? window.innerWidth : screen.width;
                scrollPercent = Math.min(1, Math.max(0, scrollPercent));
                let thirdContainerTransition = document.getElementById(
                    "thirdcontainer-transition"
                );
                thirdContainerTransition.style.transform = `translateY(${
                    100 - scrollPercent * (100 + 10)
                }%)`;
                pagination.classList.add("changeModpack");
                if (scrollPosition >= bannerHeight * 5.75) {
                    imageContainer.classList.add("transition3C");
                    scrollPercent =
                        (scrollPosition - bannerHeight * 5.75) /
                        (bannerHeight * 6.5 - bannerHeight * 5.75);
                    scrollPercent = Math.min(1, Math.max(0, scrollPercent));
                    if (width > 767) {
                        imageContainer.style.width = `${
                            42.5 + scrollPercent * (100 - 42.5)
                        }vw`;
                        imageContainer.style.height = `${
                            74.375 + scrollPercent * (100 - 74.375)
                        }vh`;
                        imageContainer.style.left = `${
                            3.75 + scrollPercent * (-50 - 3.75)
                        }vw`;
                        imageContainer.style.top = `${
                            6.5625 + scrollPercent * (-12.5 - 6.5625)
                        }vh`;
                    } else {
                        imageContainer.style.height = `${
                            87.5 / 2 + scrollPercent * (100 - 87.5 / 2)
                        }vh`;
                        imageContainer.style.top = `${
                            0 + scrollPercent * (-56.25 - 0)
                        }vh`;
                    }
                    imageContainer.style.borderRadius = `${
                        1.75 - scrollPercent * (1.75 - 0)
                    }vw`;
                    secondContainerElements[0].style.filter = `blur(${
                        scrollPercent * 5
                    }px)`;
                    secondContainerNav.style.filter = `blur(${
                        scrollPercent * 5
                    }px)`;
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
            let thirdContainerTransition = document.getElementById(
                "thirdcontainer-transition"
            );
            thirdContainerTransition.style.transform = `translateY(100%)`;
            if (scrollPosition >= bannerHeight * 5.4) {
                pagination.classList.remove("changeModpack");
            }
            secondContainerElements[0].style.filter = `blur(0px)`;
            secondContainerNav.style.filter = `blur(0px)`;
            imageGallery.classList.remove("preTransition3C");
        }
    } else if (scrollPosition < bannerHeight * 12.5) {
        let thirdContainerTransition = document.getElementById(
            "thirdcontainer-transition"
        );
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

// Scroll to reveal for the Big Intro Heading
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

// Toggle Class Functionality Used for parallax Headings
const toggleClass = (el, className, hide) => {
    setTimeout(() => {
        el.classList.toggle(className);
    }, 100);

    if (hide) {
        el.classList.add("hide");
        setTimeout(() => {
            el.style.display = "none";
            el.classList.remove("hide");
            setTimeout(() => {
                el.style.display = "flex";
            }, 100);
        }, 1000);
    } else {
        el.classList.remove("hide");
    }
};

// --------- Parallax Heading ---------

// Pin/unPin the heading at the center while inside the mod section
const parallaxHeadingContainer = document.querySelector(".parallaxHeadings");
gsap.to(".parallaxHeadings", {
    scrollTrigger: {
        trigger: ".parallaxHeadings",
        start: "center center",
        endTrigger: ".modSection",
        end: "bottom bottom",
        pin: true,
        pinSpacing: false,
    },
});

// Show different heading per 3 modcards
const parallaxHeading1 = document.querySelector(".parallaxHeading1");
const parallaxHeading2 = document.querySelector(".parallaxHeading2");
const parallaxHeading3 = document.querySelector(".parallaxHeading3");

gsap.to(".modSection", {
    scrollTrigger: {
        trigger: ".modGroup1",
        start: "top bottom",
        end: "bottom bottom",
        scrub: 1,
        onToggle: function (self) {
            if (self.isActive) {
                toggleClass(parallaxHeading1, "show1", false);
            } else {
                toggleClass(parallaxHeading1, "show1", true);
            }
        },
    },
});
gsap.to(".modSection", {
    scrollTrigger: {
        trigger: ".modGroup2",
        start: "top bottom",
        end: "bottom bottom",
        scrub: 1,
        onToggle: function (self) {
            if (self.isActive) {
                toggleClass(parallaxHeading2, "show2", false);
            } else {
                toggleClass(parallaxHeading2, "show2", true);
            }
        },
    },
});
gsap.to(".modSection", {
    scrollTrigger: {
        trigger: ".modGroup3",
        start: "top bottom",
        end: "bottom bottom",
        scrub: 1,
        onToggle: function (self) {
            if (self.isActive) {
                toggleClass(parallaxHeading3, "show3", false);
            } else {
                toggleClass(parallaxHeading3, "show3", true);
            }
        },
    },
});

// --------- Parallax Images ---------
const modImages = document.querySelectorAll(".modImageContainer img");
modImages.forEach((modImg) => {
    gsap.to(modImg, {
        y: "-80px",
        scrollTrigger: {
            trigger: modImg,
            start: "top 70%",
            end: "bottom 20%",
            scrub: true,
        },
    });
});

// --------- CUSTOM SCROLLBAR ---------
// Update the thumb according to page scroll progress
function updateScrollbar() {
    const scrollPercentage =
        (window.scrollY /
            (document.documentElement.scrollHeight - window.innerHeight)) *
        100;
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

gsap.to(scrollThumb, {
    scrollTrigger: {
        trigger: ".commentContainer",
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

    tl.to(".teamTransitionCover", { height: 0, duration: 4 }, "5");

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
    tl.to(".CTsection", { top: "0", duration: 4 }, "CT2");
    tl.add(() => {
        lenis.stop();
        scrollBarTrack.classList.toggle("invisible");
        document
            .querySelector(".CTImgContainer")
            .classList.toggle("fullScreen");
        document.getElementById("seeYouText").classList.toggle("fullScreen");
        setTimeout(() => {
            lenis.start();
        }, 1050);
    }, ">");
    tl.to({}, { duration: 0.5});
}, 1000);
