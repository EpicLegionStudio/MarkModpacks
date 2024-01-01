function init() {
    fetchModpackData();
    new SmoothScroll(document, 80, 12)
    if (window.scrollY > document.getElementById("banner").offsetHeight * 3.5) {
        let midTextContainer = document.querySelector('.midTextContainer');
        midTextContainer.style.position = 'absolute';
        midTextContainer.style.top = `${document.getElementById("banner").offsetHeight * 3.5}px`;
        document.getElementById("MidText").style.transform = 'translateY(-120vh)';
        document.getElementById("MidText2").style.transform = 'translateY(-100vh)';
        document.getElementById("MidText2").style.top = '50%'
    }
    document.querySelector('.viewMoreAndProfile').style.top = 0;
}

// this is fucking copy pasted (by don)
function SmoothScroll(target, speed, smooth) {
    if (target === document)
        target = (document.scrollingElement
            || document.documentElement
            || document.body.parentNode
            || document.body)

    let moving = false
    let pos = target.scrollTop
    let frame = target === document.body
        && document.documentElement
        ? document.documentElement
        : target

    target.addEventListener('mousewheel', scrolled, { passive: false })
    target.addEventListener('DOMMouseScroll', scrolled, { passive: false })

    function scrolled(e) {
        e.preventDefault();

        let delta = normalizeWheelDelta(e)

        pos += -delta * speed
        pos = Math.max(0, Math.min(pos, target.scrollHeight - frame.clientHeight)) // limit scrolling

        if (!moving) update()
    }

    function normalizeWheelDelta(e) {
        if (e.detail) {
            if (e.wheelDelta)
                return e.wheelDelta / e.detail / 40 * (e.detail > 0 ? 1 : -1) // Opera
            else
                return -e.detail / 3
        } else
            return e.wheelDelta / 120
    }

    function update() {
        moving = true

        let delta = (pos - target.scrollTop) / smooth

        target.scrollTop += delta

        if (Math.abs(delta) > 0.5)
            requestFrame(update)
        else
            moving = false
    }

    let requestFrame = function () {
        return (
            window.requestAnimationFrame ||
            window.webkitRequestAnimationFrame ||
            window.mozRequestAnimationFrame ||
            window.oRequestAnimationFrame ||
            window.msRequestAnimationFrame ||
            function (func) {
                window.setTimeout(func, 1000 / 50);
            }
        );
    }()
}
// above code was copy pasted by don

window.onload = init;

let selectedOption = 0;

let DLDownloadsText;
let DLVersionsText;
let BPDownloadsText;
let RINDownloadsText;
let RINVersionsText;
let WILDDownloadsText;
let WILDVersionsText;
let EGDownloadsText;

// Fetch appropriate data
function fetchModpackData() {
    fetch("https://api.modrinth.com/v2/project/dying-light")
        .then(response => response.json())
        .then(data => {
            DLDownloadsText = data.downloads.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",");
            DLVersionsText = data.game_versions.join("<br />");
            DLVersionsText += "<br />" + data.game_versions[0];
            changeTextDL();
        });
    fetch('https://api.cfwidget.com/508176')
        .then(response => response.json())
        .then(data => {
            BPDownloadsText = data.downloads.total.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",");
        });
    fetch("https://api.modrinth.com/v2/project/rinthed")
        .then(response => response.json())
        .then(data => {
            RINDownloadsText = data.downloads.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",");
            RINVersionsText = data.game_versions.join(" · ");
        });
    fetch("https://api.modrinth.com/v2/project/wild")
        .then(response => response.json())
        .then(data => {
            WILDDownloadsText = data.downloads.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",");
            WILDVersionsText = data.game_versions.join(" · ");
        });
    fetch('https://api.cfwidget.com/411167')
        .then(response => response.json())
        .then(data => {
            EGDownloadsText = data.downloads.total.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",");
        });
}

let versionsScrollerIndex = 0;
function versionsScrollerFunction() {
    let versions = document.getElementById("VersionsText");
    versionsScrollerIndex++;
    versionsLines = versions.innerHTML.split("<br />");

    if (versionsScrollerIndex > 3) {
        versions.style.transition = "none";
        versionsScrollerIndex = 0;
        versions.style.transform = `translateY(${-(versionsScrollerIndex)}em)`;
        setTimeout(function () {
            versions.style.transition = "transform 0.2s ease-in-out";
            versionsScrollerIndex++;
            versions.style.transform = `translateY(${-(versionsScrollerIndex)}em)`;
        }, 10);
    } else {
        versions.style.transition = "transform 0.2s ease-in-out";
        versions.style.transform = `translateY(${-(versionsScrollerIndex)}em)`;
    }
}

let versionsScroller = setInterval(versionsScrollerFunction, 2000);

document.addEventListener('DOMContentLoaded', function () {
    let mainTitle = document.querySelector('.mainTitle');
    let mainTitle2 = document.querySelector('.mainTitle2');
    let mainTitle3 = document.querySelector('.mainTitle3');
    mainTitle.classList.add('reveal');
    mainTitle2.classList.add('reveal');
    mainTitle3.classList.add('reveal');
});

window.addEventListener("keydown", function (e) {
    if (["Space", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].indexOf(e.code) > -1) {
        // e.preventDefault();
    }
}, false);

const homePage = document.getElementById("banner");
const imageContainer = document.querySelector('.imageContainer');
const firstContainer = document.querySelector('.bannerContainer');
const secondContainer = document.querySelector('.secondContainer');
const fifthContainer = document.querySelector('.fifthContainer');

window.addEventListener('load', function () {
    if (window.location.hash !== '' && homePage.opacity !== 0) {
        window.location.href = "";
        this.document.body.scrollTop = 0;
    }
});

let inCollapseTransition = false;
let inExpandTransition = false;

window.addEventListener('scroll', function () {
    let scrollPosition = window.scrollY;
    let banner = document.getElementById('banner');
    let bannerHeight = banner.offsetHeight;

    let midTextContainer = document.querySelector('.midTextContainer');
    let secondContainerNav = document.querySelector('.secondContainerNavContainer');
    let midText = document.getElementById('MidText');
    let midText2 = document.getElementById('MidText2');
    let secondContainerElements = [document.getElementById('Summary'), document.getElementById('Heading'), document.querySelector('.imageContainer')];

    if (scrollPosition >= bannerHeight * 3.5) {
        if (midTextContainer.style.position !== 'absolute') {
            midText2.style.transform = 'translateY(-100vh)';
            midTextContainer.style.position = 'absolute';
            midTextContainer.style.top = `${bannerHeight * 3.5}px`;
        }
        if (scrollPosition <= bannerHeight * 4.5) {
            let scrollPercent = (scrollPosition - bannerHeight * 3.5) / (bannerHeight * 4.5 - bannerHeight * 3.5);
            scrollPercent = Math.min(1, Math.max(0, scrollPercent));
            secondContainerElements.forEach(function (element) {
                element.style.top = `${10 - scrollPercent * (10 - 0)}%`;
                element.style.opacity = `${0 - scrollPercent * (0 - 1)}`;
            });
            if (scrollPosition >= bannerHeight * 4) {
                scrollPercent = (scrollPosition - bannerHeight * 4) / (bannerHeight * 4.5 - bannerHeight * 4);
                secondContainerNav.style.top = `${-14.5 - scrollPercent * (-14.5 - 0)}vh`;
            } else {
                secondContainerNav.style.top = '-14.5vh';
            }
        } else {
            secondContainerElements.forEach(function (element) {
                element.style.top = '0%';
                element.style.opacity = '1';
            });
            secondContainerNav.style.top = '0vh';
            const thirdContainerElements = document.querySelectorAll('.thirdContainerBoxTitle');
            const modifiers = [1.5, 2.5, 1.5, 2.5, 2.5, 1.75, 4.5, 3.5, 2.5];
            if (scrollPosition <= bannerHeight * 12.5) {
                scrollPercent = 1 - (scrollPosition - bannerHeight * 4.5) / (bannerHeight * 12.5 - bannerHeight * 4.5);
                for (let i = 0; i < thirdContainerElements.length; i++) {
                    thirdContainerElements[i].style.transform = `translateY(${scrollPercent * modifiers[i] * 100}%)`;
                }
            } else {
                thirdContainerElements.forEach(function (element) {
                    element.style.transform = `translateY(0%)`;
                });
            }
        }
        if (scrollPosition >= bannerHeight * 5) {
            let pagination = document.querySelector('.pagination');
            let imageGallery = document.getElementById('ImageGallery');
            if (scrollPosition >= bannerHeight * 5.5) {
                let scrollPercent = (scrollPosition - bannerHeight * 5.5) / (bannerHeight * 6 - bannerHeight * 5.5);
                scrollPercent = Math.min(1, Math.max(0, scrollPercent));
                imageGallery.style.transform = `translateY(-${scrollPercent * 100}%)`;
                imageGallery.classList.add('preTransition3C')
                pagination.style.transform = `translateY(200%)`;
                let imageContainer = document.querySelector('.imageContainer');
                if (scrollPosition >= bannerHeight * 5.75) {
                    imageContainer.classList.add('transition3C');
                    scrollPercent = (scrollPosition - bannerHeight * 5.75) / (bannerHeight * 6.5 - bannerHeight * 5.75);
                    scrollPercent = Math.min(1, Math.max(0, scrollPercent));
                    imageContainer.style.width = `${50 + scrollPercent * (100 - 50)}vw`;
                    imageContainer.style.height = `${85.5 + scrollPercent * (100 - 85.5)}vh`;
                    imageContainer.style.left = `${0 + scrollPercent * (-50 - 0)}vw`;
                    imageContainer.style.top = `${0 + scrollPercent * (-14.5 - 0)}vh`;
                    imageContainer.style.borderRadius = `${1.75 - scrollPercent * (1.75 - 0)}vw`;
                    if (scrollPosition >= bannerHeight * 6.5) {
                        secondContainer.style.position = 'absolute';
                        secondContainerNav.style.position = 'absolute';
                    } else {
                        secondContainer.style.position = 'fixed';
                        secondContainerNav.style.position = 'fixed';
                    }
                } else {
                    imageContainer.classList.remove('transition3C');
                }
            } else {
                // imageGallery.style.transform = `translateY(0%)`;
                imageGallery.classList.remove('preTransition3C');
                pagination.style.transform = `translateY(0%)`;
            }
        }
    } else {
        secondContainerElements.forEach(function (element) {
            element.style.top = '10%';
            element.style.opacity = '0';
        });
        if (midTextContainer.style.position !== 'fixed') {
            midTextContainer.style.position = 'fixed';
            midTextContainer.style.top = '0';
        }
        if (scrollPosition < bannerHeight / 2) {
            banner.style.scale = 1 - ((scrollPosition / bannerHeight) / 20);
        }
        banner.style.borderRadius = `${scrollPosition / bannerHeight * 5}vw`;
        if (scrollPosition < bannerHeight) {
            midText.style.top = `${100 - (scrollPosition - (bannerHeight / 2)) / bannerHeight * 100}%`;
            midText.style.transform = 'translateY(0)';
            banner.style.backgroundPositionY = `${80 - scrollPosition / bannerHeight * 225}%`;
        } else {
            midText.style.transform = 'translateY(-50%)';
            let text = midText.textContent.split('');
            let n = Math.floor((scrollPosition - bannerHeight) / bannerHeight * (text.length + 1));
            for (let i = 0; i < text.length; i++) {
                if (i < n) {
                    text[i] = '<span class="highlight">' + text[i] + '</span>';
                }
            }
            midText.innerHTML = text.join('');
            if (scrollPosition > bannerHeight * 2) {
                midText.style.transform = 'translateY(-120vh)';
                if (scrollPosition < bannerHeight * 2.5) {
                    midText2.style.top = `${100 - (scrollPosition - bannerHeight * 2) / bannerHeight * 100}%`;
                    midText2.style.transform = 'translateY(0)';
                } else {
                    midText2.style.transform = 'translateY(-150%)';
                    let text2 = midText2.textContent.split('');
                    n = Math.floor((scrollPosition - bannerHeight * 2.5) / bannerHeight * (text2.length + 1));
                    for (let i = 0; i < text2.length; i++) {
                        if (i < n) {
                            text2[i] = '<span class="highlight">' + text2[i] + '</span>';
                        }
                    }
                    midText2.innerHTML = text2.join('');
                }
            }
        }
    }
});

// secondContainer.addEventListener('wheel', handleSecondContainer, false);

// firstContainer.addEventListener('wheel', handleFirstContainer, false);

function collapseSecondContainer() {
    if (inCollapseTransition) {
        return;
    }
    inCollapseTransition = true;
    document.getElementById("2Nav1").style.transform = "translateY(-100%)";
    document.getElementById("2Nav2").style.transform = "translateY(-100%)";
    document.getElementById("2Nav3").style.transform = "translateY(-100%)";
    document.getElementById("2Nav4").style.transform = "translateY(-100%)";
    document.getElementById("2Nav5").style.transform = "translateY(-100%)";
    document.getElementById("Slider").style.left = "-20%";
    headers = document.getElementById("Heading").children;
    title = document.getElementById("Title");
    title.style.transform = "translateY(-100%)";
    title.style.opacity = 0;
    title.style.filter = "blur(5px)";
    for (let i = 1; i < headers.length; i++) {
        headers[i].style.transform = "translateY(-200%)";
        headers[i].style.opacity = 0;
        headers[i].style.filter = "blur(5px)";
    }
    summary = document.getElementById("Summary");
    summary.style.transform = "translateY(-20%)";
    summary.style.opacity = 0;
    summary.style.filter = "blur(5px)";
    imageContainer.style.transform = 'translateY(-5%)';
    imageContainer.style.opacity = 0;
    imageContainer.style.filter = "blur(5px)";
    downloadButton = document.querySelector(".redirect");
    downloadButton.style.transform = 'translateY(-100%)';
    downloadButton.style.opacity = 0;
    downloadButton.style.filter = "blur(5px)";
}

function expandSecondContainer() {
    if (inExpandTransition) {
        return;
    }
    inExpandTransition = true;
    updateImagePositions();
    for (let i = 0; i < 5; i++) {
        setTimeout(function () {
            document.getElementById("2Nav" + (i + 1)).style.transform = "translateY(0%)";
        }, 100 * i);
    }
    document.getElementById("Slider").style.left = `${selectedOption * 20}%`;
    setTimeout(function () {
        title = document.getElementById("Title");
        title.style.transform = "translateY(0%)";
        title.style.opacity = 1;
        title.style.filter = "blur(0px)";
    }, 0);
    headers = document.getElementById("Heading").children;
    for (let i = 1; i < headers.length; i++) {
        setTimeout(function () {
            headers[i].style.transform = "translateY(0%)";
            headers[i].style.opacity = 1;
            headers[i].style.filter = "blur(0px)";
        }, 0 + 100);
    }
    setTimeout(function () {
        summary = document.getElementById("Summary");
        summary.style.transform = "translateY(0%)";
        summary.style.opacity = 1;
        summary.style.filter = "blur(0px)";
    }, 0 + 200);
    setTimeout(function () {
        imageContainer.style.transform = 'translateY(0%) scale(0.85)';
        imageContainer.style.opacity = 1;
        imageContainer.style.filter = "blur(0px)";
    }, 350);
    setTimeout(function () {
        downloadButton = document.querySelector(".redirect");
        downloadButton.style.transform = 'translateY(0%)';
        downloadButton.style.opacity = 1;
        downloadButton.style.filter = "blur(0px)";
        inExpandTransition = false;
    }, 450);
}

function latchState(newselect, normalClass, selectedClass) {
    const mylist = document.getElementsByClassName(selectedClass);
    for (element of mylist) {
        element.className = `${normalClass}`;
    }
    newselect.className = `${selectedClass}`;
}

// This part is needed to make sure people with wide screens 
// will not get blank margins on the sides of the banner 
function correction() {
    let pageHeight = window.innerHeight;
    let pageWidth = window.innerWidth;
    let minHeight = Math.floor((107 * pageWidth) / 192);
    let extra = minHeight - pageHeight;
    let correctionValue = 100;
    if (extra > 0) {
        correctionValue = Math.floor(minHeight * 100 / pageHeight);
    }
    return correctionValue;
}

const optionButtons = document.querySelectorAll(".opt-unselect, .opt-select");

for (let i = 0; i < optionButtons.length; i++) {
    optionButtons[i].addEventListener("click", function () {
        latchState(optionButtons[i], "opt-unselect", "opt-select");
    });
}

function hoverOption(index) {
    const sliderLine = document.getElementById('Slider');

    sliderLine.style.left = `${index * 20}%`;
}

const slider = document.getElementById('sliderNav');
slider.addEventListener('mouseleave', function () {
    hoverOption(selectedOption);
});

function changeTextDL() {
    document.getElementById("SliderBackground").style.left = "0%";
    const versions = document.getElementById("VersionsText");
    versions.style.transition = "none";
    setTimeout(function () {
        versions.style.transform = `translateY(0em)`;
    }, 10);
    clearInterval(versionsScroller);
    versionsScroller = setInterval(versionsScrollerFunction, 2000);
    selectedOption = 0;
    document.getElementById('Title')
        .innerHTML = "DYING LIGHT";
    document.getElementById('Summary')
        .innerHTML = "Hello Pilgrim! Welcome to Villedor, a once lavish city now in ruins due to the horrific Harran virus. You are very capable of surviving in such a town, though, as you have many techniques up your alley! You are a very good parkourist, with many moves to dodge zombies and climb up buildings to escape those near-death situations. Finally, you have tons of weapons in your arsenal to craft and use; for example, pipes, hammers, sticks, machetes, and the list goes on. Now it's your turn to go out there and defeat the zombies.";
    document.getElementById("DownloadsText").textContent = "";
    document.getElementById("VersionsText").textContent = " ";
    document.getElementById("DownloadsText").textContent = DLDownloadsText;
    document.getElementById("VersionsText").innerHTML = DLVersionsText;
    updateDownloadButton("https://modrinth.com/modpack/dying-light");
}

function changeTextBP() {
    document.getElementById("SliderBackground").style.left = "20%";
    const versions = document.getElementById("VersionsText");
    versions.style.transition = "none";
    setTimeout(function () {
        versions.style.transform = `translateY(0em)`;
    }, 10);
    clearInterval(versionsScroller);
    selectedOption = 1;
    document.getElementById('Title')
        .innerHTML = "BRUHPAK 2";
    document.getElementById('Summary')
        .innerHTML = "Bruhpak2 has all the fun and silliness that players love, plus OG mods, magic, and a tech side for hardcore and veteran players. Tech-savvy people can now try automating anything with moving belts, tools powered by RF waves, computers, and even rockets and MISSLES!!! And builders, don't worry—I haven't forgotten about you! We have mods that let you make almost perfect buildings and brand-new decorations, right down to the smallest details!";
    document.getElementById("DownloadsText").textContent = "";
    document.getElementById("VersionsText").textContent = "1.16.5";
    document.getElementById("DownloadsText").textContent = BPDownloadsText;
    updateDownloadButton("https://www.curseforge.com/minecraft/modpacks/bruhpak-2");
}

function changeTextRIN() {
    document.getElementById("SliderBackground").style.left = "40%";
    const versions = document.getElementById("VersionsText");
    versions.style.transition = "none";
    setTimeout(function () {
        versions.style.transform = `translateY(0em)`;
    }, 10);
    clearInterval(versionsScroller);
    selectedOption = 2;
    document.getElementById('Title')
        .innerHTML = "RINTHED";
    document.getElementById('Summary')
        .innerHTML = "A labyrinth of mods. Labyrinth: Something extremely complex | the rinthed pack is a complex pack with all types of mods going into it. As it shows the best forge mods Modrinth has to offer and levels up with Modrinth community. As of right now im focused on dying light but I could resume this pack so stay tuned for updates on discord and such.";
    document.getElementById("DownloadsText").textContent = "";
    document.getElementById("VersionsText").textContent = "";
    document.getElementById("DownloadsText").textContent = RINDownloadsText;
    document.getElementById("VersionsText").textContent = RINVersionsText;
    updateDownloadButton("https://modrinth.com/modpack/rinthed");
}

function changeTextWILD() {
    document.getElementById("SliderBackground").style.left = "60%";
    const versions = document.getElementById("VersionsText");
    versions.style.transition = "none";
    setTimeout(function () {
        versions.style.transform = `translateY(0em)`;
    }, 10);
    clearInterval(versionsScroller);
    selectedOption = 3;
    document.getElementById('Title')
        .innerHTML = "WILD";
    document.getElementById('Summary')
        .innerHTML = "Hello and welcome to the WILD, this modepack features the best mods from the WILD update for both Forge and Fabric! It brings tons of new things to do in this amazing update, such as custom building, QOL changes, bosses, and tons of new weapons to try out! Come and try this amazing pack. See ya there!";
    document.getElementById("DownloadsText").textContent = "";
    document.getElementById("VersionsText").textContent = "";
    document.getElementById("DownloadsText").textContent = WILDDownloadsText;
    document.getElementById("VersionsText").textContent = WILDVersionsText;
    updateDownloadButton("https://modrinth.com/modpack/wild");
}

function changeTextEG() {
    document.getElementById("SliderBackground").style.left = "80%";
    const versions = document.getElementById("VersionsText");
    versions.style.transition = "none";
    setTimeout(function () {
        versions.style.transform = `translateY(0em)`;
    }, 10);
    clearInterval(versionsScroller);
    selectedOption = 4;
    document.getElementById('Title')
        .innerHTML = "EPICLY GALAXY";
    document.getElementById('Summary')
        .innerHTML = "The First, the OG, the Alpha, the Omega, Here is the first ever pack ever made by Mark. Made years ago when Twitch still owned CurseForge. This was a passion project made with my amigo Don (who is helping out the website as well!). Although it got its last update a while ago, you should still try it as it features a ton of things (mainly spacecraft) for 1.12.2. Thank you, everyone.";
    document.getElementById("DownloadsText").textContent = "";
    document.getElementById("VersionsText").textContent = "1.12.2";
    document.getElementById("DownloadsText").textContent = EGDownloadsText;
    updateDownloadButton("https://www.curseforge.com/minecraft/modpacks/epic-yeeto");
}

let imageIndex = 0;
let imageGallery = document.getElementById('ImageGallery');

function changeSelectedImage() {
    hoveredMini = document.querySelector(".miniImage:hover");
    selectedMini = document.querySelector(".imageSelected");

    // If the hovered image is the same as the selected image, return early
    if (hoveredMini === selectedMini) {
        return;
    }

    if (hoveredMini === null) {
        if (document.querySelector(".circle:hover").id === "LeftArrowCircle") {
            index = selectedMini.id.split("i")[1];
            index--;
            if (index < 0) {
                index = 4;
            }
        } else if (document.querySelector(".circle:hover").id === "RightArrowCircle") {
            index = selectedMini.id.split("i")[1];
            index++;
            if (index > 4) {
                index = 0;
            }
        } else {
            return;
        }
        hoveredMini = document.getElementById("i" + index);
    }

    selectedMini.className = "miniImage";
    hoveredMini.className = "miniImage imageSelected";

    imageIndex = hoveredMini.id.split("i")[1] - 1;
    showNextImage();

    let border = document.querySelector('.border');
    let leftPos = hoveredMini.offsetLeft;
    border.style.left = leftPos + 'px';
    let bigBorder = document.querySelector('.big-border');
    bigBorder.style.left = leftPos * 1.5 + 'px';
}

pagination = document.querySelectorAll('.pagination');

for (let i = 0; i < pagination.length; i++) {
    pagination[i].addEventListener('mouseleave', function () {
        let selectedImage = document.querySelectorAll('.imageSelected')[i];
        let leftPos = selectedImage.offsetLeft;
        let border = document.querySelector('.border');
        border.style.left = leftPos + 'px';
    });
}

// Cursor follow thing
imageContainer.addEventListener('mousemove', function (e) {
    if (document.querySelectorAll('.transition3C').length > 0) {
        document.querySelectorAll('.circle').forEach(function (circle) {
            circle.style.transform = 'scale(0)';
        });
        return;
    }
    let circle;
    let rect = imageContainer.getBoundingClientRect();
    if (e.clientX - rect.left < rect.width / 4) {
        circle = document.querySelector('#LeftArrowCircle');
    } else if (e.clientX - rect.left > rect.width * 3 / 4) {
        circle = document.querySelector('#RightArrowCircle');
    } else {
        circle = document.querySelector('#ExpandArrowCircle');
    }
    if (document.querySelector('.pagination:hover') !== null) {
        circle.style.transform = 'scale(0)';
        return;
    }
    let style = window.getComputedStyle(imageContainer);
    let transform = style.getPropertyValue('transform');

    let scale = 1;
    if (transform && transform !== 'none') {
        let values = transform.split('(')[1].split(')')[0].split(',');
        scale = values[0];
    }
    let arrow = circle.children[0];
    arrow.style.transform = 'scale(1)';
    circle.style.opacity = '1';
    circles = document.querySelectorAll('.circle');
    circles.forEach(function (circle) {
        if (!circle.id.includes('Big')) {
            circle.style.transform = 'scale(1)';
        }
    });
    circle.style.transform = 'scale(1)';
    circle.style.left = ((e.clientX - rect.left) / scale - circle.offsetWidth / 2) + 'px';
    circle.style.top = ((e.clientY - rect.top) / scale - circle.offsetWidth / 2) + 'px';
    otherArrows = document.querySelectorAll('.arrow:not(#' + circle.id.substring(0, circle.id.length - 6) + ')');
    otherArrows.forEach(function (otherArrow) {
        otherArrowParent = document.getElementById(otherArrow.id + 'Circle');
        if (otherArrowParent !== null) {
            otherArrowParent.style.opacity = '0';
            otherArrow.style.transform = 'scale(0)';
        }
    });
});

imageContainer.addEventListener('mouseleave', function (e) {
    let circle;
    let rect = imageContainer.getBoundingClientRect();
    if (e.clientX - rect.left < rect.width / 4) {
        circle = document.getElementById('LeftArrowCircle');
    } else if (e.clientX - rect.left > rect.width * 3 / 4) {
        circle = document.getElementById('RightArrowCircle');
    } else {
        circle = document.getElementById('ExpandArrowCircle');
    }
    circle.style.transform = 'scale(0)';

    let imageGallery = document.querySelector('#ImageGallery');
    imageGallery.classList.add('transition');
    setTimeout(function () {
        imageGallery.classList.remove('transition');
    }, 500);
    return;
});

imageContainer.addEventListener('mouseenter', function (e) {
    if (document.querySelectorAll('.transition3C').length > 0) {
        document.querySelectorAll('.circle').forEach(function (circle) {
            circle.style.transform = 'scale(0)';
        });
        return;
    }
    let circle;
    let rect = imageContainer.getBoundingClientRect();
    if (e.clientX - rect.left < rect.width / 4) {
        circle = document.getElementById('LeftArrowCircle');
    } else if (e.clientX - rect.left > rect.width * 3 / 4) {
        circle = document.getElementById('RightArrowCircle');
    } else {
        circle = document.getElementById('ExpandArrowCircle');
    }
    circle.style.transform = 'scale(1)';
});

document.addEventListener('mousemove', function (e) {
    let imageGallery = document.querySelector('#ImageGallery');
    if (document.querySelectorAll('.transition3C').length > 0) {
        return;
    }
    if (document.querySelector('.imageContainer:hover') != null) {
        imageGallery.classList.add('reset');
        imageGallery.style.transform = 'translateX(0%) translateY(0%)';
        setTimeout(function () {
            imageGallery.classList.remove('reset');
        }, 300);
        return;
    }

    if (document.querySelector('.preTransition3C') !== null) {
        return;
    }

    let xPercent = (e.clientX / window.innerWidth) * 2 - 1;
    let yPercent = (e.clientY / window.innerHeight) * 8 - 4;

    let translateX = Math.max(-20, Math.min(20, xPercent));
    let translateY = Math.max(-15, Math.min(15, yPercent));

    imageGallery.style.transform = 'translateX(' + translateX + '%) translateY(' + translateY + '%)';
});

function showNextImage() {
    imageIndex++;
    if (imageIndex > 4) {
        imageIndex = 0;
    }
    imageGallery.style.translate = (-(imageIndex - 2) * 26) + '%';

    hoveredMini = document.getElementById("i" + imageIndex);
    selectedMini = document.querySelector(".imageSelected");

    selectedMini.className = "miniImage";
    hoveredMini.className = "miniImage imageSelected";

    imageIndex = hoveredMini.id.split("i")[1];

    let border = document.querySelector('.border');
    let leftPos = hoveredMini.offsetLeft;
    border.style.left = leftPos + 'px';
    updateImagePositions();
}

function showPreviousImage() {
    imageIndex--;
    if (imageIndex < 0) {
        imageIndex = 4;
    }
    imageGallery.style.translate = (-(imageIndex - 2) * 26) + '%';

    hoveredMini = document.getElementById("i" + imageIndex);
    selectedMini = document.querySelector(".imageSelected");

    selectedMini.className = "miniImage";
    hoveredMini.className = "miniImage imageSelected";

    imageIndex = hoveredMini.id.split("i")[1];

    let border = document.querySelector('.border');
    let leftPos = hoveredMini.offsetLeft;
    border.style.left = leftPos + 'px';
    updateImagePositions();
}

enlargedContainer = document.getElementById('EnlargedImageContainer');

let bigImages = document.querySelectorAll('.big-image');
bigImages.forEach((img, index) => {
    img.style.transform = `translateX(${index * 100}%)`;
});

function enlargeImage() {
    updateImagePositions();
    enlargedContainer.style.scale = '1';
}

enlargedContainer.onmousemove = function (event) {
    let rect = this.getBoundingClientRect();
    let x = event.clientX - rect.left;
    let y = event.clientY - rect.top;

    let circle;
    if (x < rect.width / 4) {
        circle = document.getElementById('LeftArrowCircleBig');
    } else if (x > rect.width * 3 / 4) {
        circle = document.getElementById('RightArrowCircleBig');
    } else {
        circle = document.getElementById('ContractArrowCircleBig');
    }

    if (document.querySelector('.pagination:hover') !== null) {
        circle.style.transform = 'scale(0)';
        return;
    }

    circle.style.transform = 'scale(1)';
    circle.style.opacity = '1';
    circle.children[0].style.transform = 'scale(1)';

    circle.style.left = x / 1 - circle.offsetWidth / 2 + 'px';
    circle.style.top = y / 1 - circle.offsetWidth / 2 + 'px';

    let otherArrows = document.querySelectorAll('.arrow:not(#' + 'Big' + circle.id.substring(0, circle.id.length - 9) + ')');
    otherArrows.forEach(function (otherArrow) {
        otherArrowParent = document.getElementById(otherArrow.id.substring(3) + 'CircleBig');
        if (otherArrowParent !== null) {
            otherArrowParent.style.opacity = '0';
            otherArrowParent.style.transform = 'scale(1)';
            otherArrow.style.transform = 'scale(0)';
        }
    });
};

enlargedContainer.onmouseenter = function (event) {
    document.getElementById('RightArrowCircleBig').style.transform = 'scale(1)';
    document.getElementById('LeftArrowCircleBig').style.transform = 'scale(1)';
}

enlargedContainer.onmouseleave = function (event) {
    document.getElementById('RightArrowCircleBig').style.transform = 'scale(0)';
    document.getElementById('LeftArrowCircleBig').style.transform = 'scale(0)';
}

function nextEnlargedImage() {
    imageIndex++;
    if (imageIndex > 4) {
        imageIndex = 0;
    }
    updateImagePositions();
}

function previousEnlargedImage() {
    imageIndex--;
    if (imageIndex < 0) {
        imageIndex = 4;
    }
    updateImagePositions();
}

function updateImagePositions() {
    let imgs = document.querySelectorAll('.big-image');
    imgs.forEach(function (img) {
        img.style.transform = 'translateX(' + (-(imageIndex - 2) * 100) + '%)';
    });
    let border = document.querySelector('.big-border');
    let leftPos = document.getElementById('i' + imageIndex).offsetLeft;
    border.style.left = leftPos * 1.5 + 'px';
}

function contractImage() {
    enlargedContainer.style.scale = '0';
}

function updateDownloadButton(url) {
    // document.getElementById("downloadButton").setAttribute("onclick", `window.location.href='${url}'`);
}

let delayInMilliseconds = 750; //0.75 second

const el = document.querySelector('.mainTitle3');
setInterval(() => {
    const opacity = parseFloat(el.style.opacity);
    el.style.opacity = opacity === 0 ? 1 : 0;
}, delayInMilliseconds);

fifthContainer.addEventListener('mousemove', function (e) {
    let x = e.pageX;
    let y = e.pageY;
    let cursor = document.getElementById('FifthContainerCursor');
    let radius = cursor.offsetWidth / 2;
    cursor.style.left = x - radius + 'px';
    cursor.style.top = y - radius + 'px';
    let profilePics = document.querySelectorAll('.profilePaginationContainer:hover');
    if (profilePics.length > 0) {
        cursor.style.scale = '0';
    } else {
        cursor.style.scale = '1';
    }
});

fifthContainer.addEventListener('mouseleave', function () {
    let cursor = document.getElementById('FifthContainerCursor');
    cursor.style.scale = '0';
});

fifthContainer.addEventListener('mouseenter', function () {
    let cursor = document.getElementById('FifthContainerCursor');
    cursor.style.scale = '1';
});

function clickPFPTransition(index, newPFP) {
    let dot = document.getElementById("profilePaginationLine");
    let oldPFP = document.querySelector(".pfpSelected");
    oldPFP.classList.remove("pfpSelected");
    newPFP.classList.add("pfpSelected")
    dot.style.right = `${index * 4}em`;
    changeBio(4 - index);
}

function changeBio(index) {
    let profile = document.querySelector(".profile");
    profile.style.left = `${-index * 100}vw`;
}

function expandSortBy() {
    let newest = document.getElementById("sortNew");
    let oldest = document.getElementById("sortOld");
    let likes = document.getElementById("sortLikes");
    let sortArrow = document.getElementById("sortArrow");
    if (newest.style.left == "0em") {
        newest.style.left = "-5em";
        oldest.style.left = "-5em";
        likes.style.left = "-5em";
        sortArrow.style.transform = "rotate(0deg)";
        return;
    }
    newest.style.left = "0em";
    oldest.style.left = "5em";
    likes.style.left = "10em";
    sortArrow.style.transform = "rotate(-90deg)";
}

// const parentElement = document.querySelector('.parent');

// parentElement.onmouseover = e => {
//     e.target.innerHTML = e.target.innerText.replace(/([\w]+)/g, '<span>$1</span>');
// };

// document.querySelector('.parent').innerHTML = 'AND THERE ARE MANY  \n MORE MODPACKS FOR \n YOU TO EXPLORE...';