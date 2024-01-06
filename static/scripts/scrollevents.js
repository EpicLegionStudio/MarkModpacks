const firstContainer = document.querySelector(".bannerContainer");
const secondContainer = document.querySelector(".secondContainer");

window.addEventListener("scroll", function () {
    let scrollPosition = window.scrollY;
    let banner = document.getElementById("banner");
    let bannerHeight = banner.offsetHeight;

    const midTextContainer = document.querySelector(".midTextContainer");
    const secondContainerNav = document.querySelector(
        ".secondContainerNavContainer"
    );
    const midText = document.getElementById("MidText");
    const midText2 = document.getElementById("MidText2");
<<<<<<< HEAD
    const secondContainerElements = [
        document.querySelector(".leftSecondContainer"),
        document.querySelector(".rightSecondContainer"),
    ];

    if (scrollPosition >= bannerHeight * 3.5) {
        if (midTextContainer.style.position !== "absolute") {
            midText2.style.transform = "translateY(-100vh)";
            midTextContainer.style.position = "absolute";
            midTextContainer.style.top = `${bannerHeight * 3.5}px`;
        }
        if (scrollPosition <= bannerHeight * 4.5) {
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
        } else {
            secondContainerElements.forEach(function (element) {
                element.style.top = "0%";
                element.style.opacity = "1";
            });
            secondContainerNav.style.top = "0vh";
        }
        if (scrollPosition >= bannerHeight * 5) {
            let pagination = document.querySelector(".pagination");
            let imageGallery = document.getElementById("ImageGallery");
            if (scrollPosition >= bannerHeight * 5.5) {
                let scrollPercent =
                    (scrollPosition - bannerHeight * 5.5) /
                    (bannerHeight * 6 - bannerHeight * 5.5);
                let width =
                    window.innerWidth > 0 ? window.innerWidth : screen.width;
                scrollPercent = Math.min(1, Math.max(0, scrollPercent));
                imageGallery.style.transform = `translateY(-${
                    scrollPercent * 100
                }%)`;
                imageGallery.classList.add("preTransition3C");
                pagination.style.transform = `translateY(200%)`;
                if (scrollPosition >= bannerHeight * 5.75) {
                    imageContainer.classList.add("transition3C");
                    scrollPercent =
                        (scrollPosition - bannerHeight * 5.75) /
                        (bannerHeight * 6.5 - bannerHeight * 5.75);
                    scrollPercent = Math.min(1, Math.max(0, scrollPercent));
                    if (width > 767) {
                        imageContainer.style.width = `${
                            50 + scrollPercent * (100 - 50)
                        }vw`;
                        imageContainer.style.height = `${
                            87.5 + scrollPercent * (100 - 87.5)
                        }vh`;
                    } else {
                        imageContainer.style.height = `${
                            87.5 / 2 + scrollPercent * (100 - 87.5 / 2)
                        }vh`;
                    }
                    if (width > 767) {
                        imageContainer.style.left = `${
                            0 + scrollPercent * (-50 - 0)
                        }vw`;
                        imageContainer.style.top = `${
                            0 + scrollPercent * (-12.5 - 0)
                        }vh`;
                    } else {
                        imageContainer.style.top = `${
                            0 + scrollPercent * (-56.25 - 0)
                        }vh`;
                    }
                    imageContainer.style.borderRadius = `${
                        1.75 - scrollPercent * (1.75 - 0)
                    }vw`;
                    if (scrollPosition >= bannerHeight * 6.5) {
                        secondContainer.style.position = "absolute";
                        secondContainerNav.style.position = "absolute";
                    } else {
                        secondContainer.style.position = "fixed";
                        secondContainerNav.style.position = "fixed";
                    }
                } else {
                    imageContainer.classList.remove("transition3C");
                    imageContainer.style.width = "50vw";
                    imageContainer.style.height = "87.5vh";
                }
            } else {
                // imageGallery.style.transform = `translateY(0%)`;
                imageGallery.classList.remove("preTransition3C");
                pagination.style.transform = `translateY(0%)`;
            }
        }
=======
    const secondContainerElements = [document.querySelector(".leftSecondContainer"), document.querySelector(".rightSecondContainer")];
    const pagination = document.querySelector(".pagination");
    const imageGallery = document.getElementById("ImageGallery");

    // console.log(scrollPosition / bannerHeight);

    /*
    3.5 - 4.5: 2c elements
    5.5 - 6.5: 3c transition
    6.5 - 12.5: 3c elements
    */

    if (scrollPosition < bannerHeight / 2) {
        banner.style.scale = 1 - scrollPosition / bannerHeight / 20;
>>>>>>> 7e1357b5e01a9328d2e4ffbe754c828aae3339db
    } else {
        banner.style.scale = 1 - 1 / 40;
    }

    if (scrollPosition < bannerHeight) {
        midText.style.top = `${100 - ((scrollPosition - bannerHeight / 2) / bannerHeight) * 100}%`;
        // midText.style.transform = "translateY(0)";
        banner.style.backgroundPositionY = `${80 - (scrollPosition / bannerHeight) * 225}%`;
        banner.style.borderRadius = `${(scrollPosition / bannerHeight) * 5}vw`;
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
        if (midTextContainer.style.position !== "absolute") {
            midText2.style.transform = "translateY(-100vh)";
            midTextContainer.style.position = "absolute";
            midTextContainer.style.top = `${bannerHeight * 3.5}px`;
        }
<<<<<<< HEAD
        banner.style.borderRadius = `${(scrollPosition / bannerHeight) * 5}vw`;
        if (scrollPosition < bannerHeight) {
            midText.style.top = `${
                100 - ((scrollPosition - bannerHeight / 2) / bannerHeight) * 100
            }%`;
            midText.style.transform = "translateY(0)";
            banner.style.backgroundPositionY = `${
                80 - (scrollPosition / bannerHeight) * 225
            }%`;
        } else {
            midText.style.transform = "translateY(-50%)";
            let text = midText.textContent.split("");
            let n = Math.floor(
                ((scrollPosition - bannerHeight) / bannerHeight) *
                    (text.length + 1)
            );
            for (let i = 0; i < text.length; i++) {
                if (i < n) {
                    text[i] = '<span class="highlight">' + text[i] + "</span>";
                }
            }
            midText.innerHTML = text.join("");
            if (scrollPosition > bannerHeight * 2) {
                midText.style.transform = "translateY(-120vh)";
                if (scrollPosition < bannerHeight * 2.5) {
                    midText2.style.top = `${
                        100 -
                        ((scrollPosition - bannerHeight * 2) / bannerHeight) *
                            100
                    }%`;
                    midText2.style.transform = "translateY(0)";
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
                                '<span class="highlight">' +
                                text2[i] +
                                "</span>";
                        }
                    }
                    midText2.innerHTML = text2.join("");
=======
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
    } else if (scrollPosition < bannerHeight * 5) {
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
        pagination.style.transform = `translateY(0%)`;
    } else if (scrollPosition < bannerHeight * 6.5) {
        secondContainer.style.position = "fixed";
        secondContainerNav.style.position = "fixed";
        if (scrollPosition >= bannerHeight * 5.5) {
            let scrollPercent = (scrollPosition - bannerHeight * 5.5) / (bannerHeight * 6 - bannerHeight * 5.5);
            let width = window.innerWidth > 0 ? window.innerWidth : screen.width;
            scrollPercent = Math.min(1, Math.max(0, scrollPercent));
            imageGallery.style.transform = `translateY(-${scrollPercent * 100}%)`;
            imageGallery.classList.add("preTransition3C");
            pagination.style.transform = `translateY(200%)`;
            if (scrollPosition >= bannerHeight * 5.75) {
                imageContainer.classList.add("transition3C");
                scrollPercent = (scrollPosition - bannerHeight * 5.75) / (bannerHeight * 6.5 - bannerHeight * 5.75);
                scrollPercent = Math.min(1, Math.max(0, scrollPercent));
                if (width > 767) {
                    imageContainer.style.width = `${50 + scrollPercent * (100 - 50)}vw`;
                    imageContainer.style.height = `${87.5 + scrollPercent * (100 - 87.5)}vh`;
                } else {
                    imageContainer.style.height = `${87.5 / 2 + scrollPercent * (100 - 87.5 / 2)}vh`;
>>>>>>> 7e1357b5e01a9328d2e4ffbe754c828aae3339db
                }
                if (width > 767) {
                    imageContainer.style.left = `${0 + scrollPercent * (-50 - 0)}vw`;
                    imageContainer.style.top = `${0 + scrollPercent * (-12.5 - 0)}vh`;
                } else {
                    imageContainer.style.top = `${0 + scrollPercent * (-56.25 - 0)}vh`;
                }
                imageContainer.style.borderRadius = `${1.75 - scrollPercent * (1.75 - 0)}vw`;
            } else {
                imageContainer.classList.remove("transition3C");
                imageContainer.style.width = "50vw";
                imageContainer.style.height = "87.5vh";
            }
        } else {
            imageGallery.classList.remove("preTransition3C");
            pagination.style.transform = `translateY(0%)`;
        }
    } else if (scrollPosition < bannerHeight * 12.5) {
        secondContainer.style.position = "absolute";
        secondContainerNav.style.position = "absolute";
        const thirdContainerElements = document.querySelectorAll(".thirdContainerBoxTitle");
        const modifiers = [1.5, 2.5, 1.5, 2.5, 2.5, 1.75, 4.5, 3.5, 2.5];
        let scrollPercent = 1 - (scrollPosition - bannerHeight * 4.5) / (bannerHeight * 12.5 - bannerHeight * 4.5);
        for (let i = 0; i < thirdContainerElements.length; i++) {
            thirdContainerElements[i].style.transform = `translateY(${scrollPercent * modifiers[i] * 100}%)`;
        }
    } else {
        thirdContainerElements.forEach(function (element) {
            element.style.transform = `translateY(0%)`;
        });
    }
});

gsap.registerPlugin(ScrollTrigger);
<<<<<<< HEAD
const headingEl = document.querySelector(".ctaHeading");
=======
const headingEl = document.querySelector(".parent");
>>>>>>> 7e1357b5e01a9328d2e4ffbe754c828aae3339db

Array.from(headingEl.children).forEach(function (element) {
    gsap.to(element, {
        opacity: 1,
        scrollTrigger: {
            trigger: element,
            start: "top 93%",
            end: "bottom 90%",
            scrub: true,
        },
    });
});
