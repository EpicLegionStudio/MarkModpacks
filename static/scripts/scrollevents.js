const secondContainer = document.querySelector(".secondContainer");
const midTextContainer = document.querySelector(".midTextContainer");

const headingEl = document.querySelector(".introHeading");
const scrollThumb = document.querySelector(".scrollBarThumb");
const scrollBarTrack = document.querySelector(".scrollBarTrack");

const lenis = new Lenis();

window.addEventListener("scroll", function () {
    let scrollPosition = window.scrollY;
    let banner = document.getElementById("banner");
    let bannerHeight = banner.offsetHeight;
    let lenisScrollValue = lenis.targetScroll;

    // Hide scrollbar when not scrolling
    // Function to check if user is scrolling or not by detecting if the scroll value is changing or not
    function checkValueChange() {
        if (lenis.targetScroll === lenisScrollValue) {
            // One Second delay before hiding the scrollBar
            setTimeout(() => {
                scrollBarTrack.style.opacity = "0";
            }, 1000);
        } else {
            scrollBarTrack.style.opacity = "1";
        }
    }
    setTimeout(checkValueChange, 100);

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
                        imageContainer.style.width = `${50 + scrollPercent * (100 - 50)}vw`;
                        imageContainer.style.height = `${87.5 + scrollPercent * (100 - 87.5)}vh`;
                    } else {
                        imageContainer.style.height = `${87.5 / 2 + scrollPercent * (100 - 87.5 / 2)}vh`;
                    }
                    if (width > 767) {
                        imageContainer.style.left = `${0 + scrollPercent * (-50 - 0)}vw`;
                        imageContainer.style.top = `${0 + scrollPercent * (-12.5 - 0)}vh`;
                    } else {
                        imageContainer.style.top = `${0 + scrollPercent * (-56.25 - 0)}vh`;
                    }
                    imageContainer.style.borderRadius = `${1.75 - scrollPercent * (1.75 - 0)}vw`;
                    secondContainerElements[0].style.filter = `blur(${scrollPercent * 5}px)`;
                    secondContainerNav.style.filter = `blur(${scrollPercent * 5}px)`;
                } else {
                    imageContainer.classList.remove("transition3C");
                    imageContainer.style.width = "50vw";
                    imageContainer.style.height = "87.5vh";
                    secondContainerElements[0].style.filter = `blur(0px)`;
                    secondContainerNav.style.filter = `blur(0px)`;
                }
            }
        } else {
            let thirdContainerTransition = document.getElementById("thirdcontainer-transition");
            thirdContainerTransition.style.transform = `translateY(100%)`;
            pagination.classList.remove("changeModpack");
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

// Gsap Stuff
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
    }, 300);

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

// Pin the heading at the center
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
        start: "top 110%",
        end: "bottom top",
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
        end: "bottom top",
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
        end: "bottom 20%",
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

// Parallax Images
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

// --- Custom Scrollbar
let heightNeedToBeScrolled = scrollBarTrack.clientHeight - scrollThumb.clientHeight;

// Detect scroll after the banner is gone and move the thumb on scroll and toggle the class to show it
let scrollTween = gsap.to(scrollThumb, {
    y: heightNeedToBeScrolled,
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

// Change scollbar color when reaching to Team section
gsap.to(scrollBarTrack, {
    scrollTrigger: {
        trigger: ".team-section",
        start: "top center",
        end: "max",
        onToggle: () => {
            scrollBarTrack.classList.toggle("light");
        },
    },
});

// ReCalculate the height thumb should scroll down to on resizing the screen
window.addEventListener("resize", (e) => {
    console.log("Resize");
    heightNeedToBeScrolled = scrollBarTrack.clientHeight - scrollThumb.clientHeight;
});
