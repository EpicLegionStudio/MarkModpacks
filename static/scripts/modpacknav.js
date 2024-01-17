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
    // const imagesToPreload = [];
    // for (let i = 1; i <= 5; i++) {
    //     imagesToPreload.push(`../static/images/DL${i}.png`);
    //     imagesToPreload.push(`../static/images/BP${i}.png`);
    //     imagesToPreload.push(`../static/images/rinthed${i}.png`);
    //     imagesToPreload.push(`../static/images/WILD${i}.png`);
    //     imagesToPreload.push(`../static/images/epic${i}.png`);
    // }
    // imagesToPreload.forEach((image) => {
    //     const img = new Image();
    //     img.src = image;
    // });
    fetch("api/v1/users/", {
        method: "GET",
    }).then((res) => {
        if (res.status === 200) {
            document.getElementById("profileSignInUsername").href = "profile";
            document.getElementById("settingsTab").href = "settings";
        }
        document.querySelector(".viewMoreIconBackground").style.width = `calc(4.5em + ${
            document.querySelector(".profileTitleContainer").clientWidth
        }px)`;
        res.json().then((data) => {
            const username = data.username;
            const userId = data.user_id;
            localStorage.setItem("username", username);
            localStorage.setItem("user_id", userId);
            document.getElementById("profileSignInUsername").innerHTML = username;
            document.getElementById("ProfilePFP").children[0].src = `http://127.0.0.1:5000/api/v1/users/${userId}/profile-pictures`;
            document.getElementById("selfCommentUsername").innerHTML = "Signed in as " + username;
            document.getElementById("commentPFPIMG").src = `http://127.0.0.1:5000/api/v1/users/${userId}/profile-pictures`;
            document.querySelector(".viewMoreIconBackground").style.width = `calc(4.5em + ${
                document.querySelector(".profileTitleContainer").clientWidth
            }px)`;
        });
    });
    document.querySelector(".leftSecondContainer").style.filter = "";
    document.querySelector(".secondContainerNavContainer").style.filter = "";
    document.querySelector(".loadingScreen").classList.add("hideLoader");
    setTimeout(function () {
        // Start blinking after 1.1 sec
        const el = document.querySelector(".mainTitle3");

        setInterval(() => {
            // Start blinking in 750ms
            const opacity = parseFloat(el.style.opacity);
            el.style.opacity = opacity === 0 ? 1 : 0;
        }, 750);
    }, 1100);
}

let selectedOption = 0;
let imageIndex = 0;

function hoverOption(index) {
    const sliderLine = document.getElementById("Slider");
    sliderLine.style.left = `${index * 20}%`;
}

const slider = document.getElementById("sliderNav");

slider.addEventListener("mouseleave", function () {
    hoverOption(selectedOption);
});

const dataArr = [
    {
        selectedOptionIndex: 0,
        title: "DYING LIGHT",
        summary: `Hello Pilgrim! Welcome to Villedor, a once lavish city now in ruins due to the horrific Harran virus. You are a very good parkourist, which helps you dodge zombies and climb up buildings to escape near-death situations. You have tons of weapons in your arsenal to craft and use; for example, pipes, hammers, sticks, machetes, and the list goes on. Now it's your turn to go out there and defeat the zombies.`,
        downloadText: null,
        versionText: null,
        prefix: "DL",
    },

    {
        selectedOptionIndex: 1,
        title: "BRUHPAK 2",
        summary: `Bruhpak2 has all the fun and silliness that players love, plus OG mods, magic, and a tech side for hardcore and veteran players. Tech-savvy people can now try automating anything with moving belts, tools powered by RF waves, computers, and even rockets and MISSLES!!! And builders, don't worry—I haven't forgotten about you! We have mods that let you make almost perfect buildings and brand-new decorations, right down to the smallest details!`,
        downloadText: null,
        versionText: "1.16.5",
        prefix: "BP",
    },
    {
        selectedOptionIndex: 2,
        title: "RINTHED",
        summary: `A labyrinth of mods. Labyrinth: Something extremely complex | the rinthed pack is a complex pack with all types of mods going into it. As it shows the best forge mods Modrinth has to offer and levels up with Modrinth community. As of right now im focused on dying light but I could resume this pack so stay tuned for updates on discord and such.`,
        downloadText: null,
        versionText: null,
        prefix: "rinthed",
    },
    {
        selectedOptionIndex: 3,
        title: "Wild",
        summary: `Hello and welcome to the WILD, this modepack features the best mods from the WILD update for both Forge and Fabric! It brings tons of new things to do in this amazing update, such as custom building, QOL changes, bosses, and tons of new weapons to try out! Come and try this amazing pack. See ya there!`,
        downloadText: null,
        versionText: null,
        prefix: "WILD",
    },
    {
        selectedOptionIndex: 4,
        title: "EPICLY GALAXY",
        summary: `The First, the OG, the Alpha, the Omega, Here is the first ever pack ever made by Mark. Made years ago when Twitch still owned CurseForge. This was a passion project made with my amigo Don (who is helping out the website as well!). Although it got its last update a while ago, you should still try it as it features a ton of things (mainly spacecraft) for 1.12.2. Thank you, everyone.`,
        downloadText: null,
        versionText: "1.12.2",
        prefix: "epic",
    },
];

function fetchModpackData() {
    fetch("https://api.modrinth.com/v2/project/dying-light")
        .then((response) => response.json())
        .then((data) => {
            dataArr[0].downloadText = data.downloads.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",");
            dataArr[0].downloadText = data.downloads.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",");
            dataArr[0].versionText = data.game_versions.join(" <br/> ");
            changeDetails(dataArr[0], true);
            init();
        });
    fetch("https://api.cfwidget.com/508176")
        .then((response) => response.json())
        .then((data) => {
            dataArr[1].downloadText = data.downloads.total.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",");
            dataArr[1].downloadText = data.downloads.total.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",");
        });
    fetch("https://api.modrinth.com/v2/project/rinthed")
        .then((response) => response.json())
        .then((data) => {
            dataArr[2].downloadText = data.downloads.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",");
            dataArr[2].downloadText = data.downloads.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",");
            dataArr[2].versionText = data.game_versions.join(" · ");
        });
    fetch("https://api.modrinth.com/v2/project/wild")
        .then((response) => response.json())
        .then((data) => {
            dataArr[3].downloadText = data.downloads.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",");
            dataArr[3].downloadText = data.downloads.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",");
            dataArr[3].versionText = data.game_versions.join(" <br/> ");
        });
    fetch("https://api.cfwidget.com/411167")
        .then((response) => response.json())
        .then((data) => {
            dataArr[4].downloadText = data.downloads.total.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",");
            dataArr[4].downloadText = data.downloads.total.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",");
        });
}

window.addEventListener("load", fetchModpackData);

let intervalStatus = true;
let versionsScrollerIndex = 0;
let versions = document.getElementById("VersionsText");
function versionsScrollerFunction() {
    if (intervalStatus === false) return;
    versionsScrollerIndex++;

    if (versionsScrollerIndex >= 3) {
        versionsScrollerIndex = 0;
        versions.style.transform = `translateY(${-versionsScrollerIndex}em)`;
    } else {
        versions.style.transform = `translateY(${-versionsScrollerIndex}em)`;
    }
}
setInterval(versionsScrollerFunction, 2500);

const enlargedImageContainer = document.getElementById("EnlargedImageContainer");

let modpackNavIsAnimating = false;

function setActive(clickedBtn) {
    const NavBtns = document.querySelectorAll(".navBtns");

    if (modpackNavIsAnimating) return;
    NavBtns.forEach((btn) => {
        btn.classList.remove("selected");
    });

    clickedBtn.classList.add("selected");
}

const sliderBackgroundEl = document.getElementById("SliderBackground");
const versionsTextEl = document.getElementById("VersionsText");
const TitleEl = document.getElementById("Title");
const SummaryEl = document.getElementById("Summary");
const VersionContainer = document.getElementById("Versions");
const DownloadTextEl = document.getElementById("DownloadsText");

SummaryEl.addEventListener("transitionend", () => {
    if (document.querySelector(".GOUP") === null) {
        modpackNavIsAnimating = false;
    }
});

SummaryEl.addEventListener("transitionstart", () => {
    modpackNavIsAnimating = true;
});

SummaryEl.addEventListener("transitioncancel", () => {
    modpackNavIsAnimating = false;
});

function changeDetails(data, firstLoad = false) {
    const { selectedOptionIndex, title, summary, downloadText, versionText, prefix = "DL" } = data;

    if (!firstLoad) {
        if (selectedOption === selectedOptionIndex) return;
        if (modpackNavIsAnimating) return;
    }

    // Only Have the version interval for dying light
    if (title === "DYING LIGHT") {
        intervalStatus = true;
    } else {
        intervalStatus = false;
        versionsTextEl.style.transform = "tranlateY(0)";
    }

    selectedOption = selectedOptionIndex;
    sliderBackgroundEl.style.left = `${selectedOptionIndex * 20}%`;

    // Go up after click
    TitleEl.classList.add("GOUP");
    SummaryEl.classList.add("GOUP");
    VersionContainer.classList.add("GOUP");

    setTimeout(() => {
        // Change Text
        TitleEl.innerHTML = title;
        SummaryEl.innerHTML = summary;
        DownloadTextEl.textContent = downloadText;
        versionsTextEl.innerHTML = versionText;

        // remove go up class
        TitleEl.classList.remove("GOUP");
        SummaryEl.classList.remove("GOUP");
        VersionContainer.classList.remove("GOUP");
    }, 700);

    if (!firstLoad) {
        imageIndex = 0;
        pagination[0].classList.add("changeModpack");
        const activeCollection = document.querySelector(".activeCollection");
        document.querySelector(".border").style.transform = `translateX(0)`;
        document.querySelector(".big-border").style.transform = `translateX(0)`;
        setTimeout(() => {
            activeCollection.classList.add("inactiveSoon");
            document.getElementById(`${prefix}ImageGallery`).classList.add("activeSoon");
            Array.from(document.querySelector(".imageSelected")).forEach((img) => img.classList.remove("imageSelected"));
            document.getElementById("i0").classList.add("imageSelected");
            document.getElementById("bi0").classList.add("imageSelected");
            for (let i = 0; i < 5; i++) {
                // enlargedImageContainer.children[i].src = `../static/images/${prefix + (i + 1)}.png`;
                pagination.forEach((pagination) => (pagination.children[i].children[0].src = `../static/images/${prefix + (i + 1)}.png`));
            }
        }, 300);
        setTimeout(() => {
            pagination[0].classList.remove("changeModpack");
            activeCollection.style.translate = "";
            document.getElementById(`${prefix}ImageGallery`).classList.remove("activeSoon");
            document.getElementById(`${prefix}ImageGallery`).classList.add("activeCollection");
            activeCollection.classList.remove("inactiveSoon");
            activeCollection.classList.remove("activeCollection");
        }, 1000);
    }
    versionsTextEl.style.transform = `translateY(0em)`;
}

// Image slider stuff
let imageGallery = document.getElementById("ImageGallery");
const imageContainer = document.querySelector(".imageContainer");

let imageGalleryIsAnimating = false;

imageGallery.addEventListener("transitionend", function () {
    imageGalleryIsAnimating = false;
});

imageGallery.addEventListener("transitionstart", function () {
    imageGalleryIsAnimating = true;
});

imageGallery.addEventListener("transitioncancel", function () {
    imageGalleryIsAnimating = false;
});

function changeSelectedImage() {
    let hoveredMini = document.querySelector(".miniImage:hover");
    let selectedMini = document.querySelector(".imageSelected");

    if (hoveredMini === selectedMini || imageGalleryIsAnimating) {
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

    let border = document.querySelector(".border");
    border.style.transform = `translateX(${100 * imageIndex}%)`;
    let bigBorder = document.querySelector(".big-border");
    bigBorder.style.transform = `translateX(${100 * imageIndex}%)`;
}

let pagination = document.querySelectorAll(".pagination");

// Cursor follow thing
imageContainer.addEventListener("mousemove", function (e) {
    if (document.querySelectorAll(".transition3C").length > 0) {
        document.querySelectorAll(".circle").forEach(function (circle) {
            circle.style.transform = "scale(0)";
        });
        return;
    }
    let circle;
    let rect = imageContainer.getBoundingClientRect();
    if (e.clientX - rect.left < rect.width / 4) {
        circle = document.querySelector("#LeftArrowCircle");
    } else if (e.clientX - rect.left > (rect.width * 3) / 4) {
        circle = document.querySelector("#RightArrowCircle");
    } else {
        circle = document.querySelector("#ExpandArrowCircle");
    }
    if (document.querySelector(".pagination:hover") !== null) {
        circle.style.transform = "scale(0)";
        return;
    }
    let style = window.getComputedStyle(imageContainer);
    let transform = style.getPropertyValue("transform");

    let scale = 1;
    if (transform && transform !== "none") {
        let values = transform.split("(")[1].split(")")[0].split(",");
        scale = values[0];
    }
    let arrow = circle.children[0];
    arrow.style.transform = "scale(1)";
    circle.style.opacity = "1";
    circles = document.querySelectorAll(".circle");
    circles.forEach(function (circle) {
        if (!circle.id.includes("Big")) {
            circle.style.transform = "scale(1)";
        }
    });
    circle.style.transform = "scale(1)";
    circle.style.left = (e.clientX - rect.left) / scale - circle.offsetWidth / 2 + "px";
    circle.style.top = (e.clientY - rect.top) / scale - circle.offsetWidth / 2 + "px";
    otherArrows = document.querySelectorAll(".arrow:not(#" + circle.id.substring(0, circle.id.length - 6) + ")");
    otherArrows.forEach(function (otherArrow) {
        otherArrowParent = document.getElementById(otherArrow.id + "Circle");
        if (otherArrowParent !== null) {
            otherArrowParent.style.opacity = "0";
            otherArrow.style.transform = "scale(0)";
        }
    });
});

imageContainer.addEventListener("mouseleave", function (e) {
    let circle;
    let rect = imageContainer.getBoundingClientRect();
    if (e.clientX - rect.left < rect.width / 4) {
        circle = document.getElementById("LeftArrowCircle");
    } else if (e.clientX - rect.left > (rect.width * 3) / 4) {
        circle = document.getElementById("RightArrowCircle");
    } else {
        circle = document.getElementById("ExpandArrowCircle");
    }
    circle.style.transform = "scale(0)";

    let imageGallery = document.querySelector("#ImageGallery");
    imageGallery.classList.add("transition");
    setTimeout(function () {
        imageGallery.classList.remove("transition");
    }, 500);
    return;
});

imageContainer.addEventListener("mouseenter", function (e) {
    if (document.querySelectorAll(".transition3C").length > 0) {
        document.querySelectorAll(".circle").forEach(function (circle) {
            circle.style.transform = "scale(0)";
        });
        return;
    }
    let circle;
    let rect = imageContainer.getBoundingClientRect();
    if (e.clientX - rect.left < rect.width / 4) {
        circle = document.getElementById("LeftArrowCircle");
    } else if (e.clientX - rect.left > (rect.width * 3) / 4) {
        circle = document.getElementById("RightArrowCircle");
    } else {
        circle = document.getElementById("ExpandArrowCircle");
    }
    circle.style.transform = "scale(1)";
});

document.addEventListener("mousemove", function (e) {
    let imageGallery = document.querySelector("#ImageGallery");
    if (document.querySelectorAll(".transition3C").length > 0) {
        return;
    }
    if (document.querySelector(".imageContainer:hover") != null) {
        imageGallery.classList.add("reset");
        imageGallery.style.transform = "translateX(0%) translateY(0%)";
        setTimeout(function () {
            imageGallery.classList.remove("reset");
        }, 300);
        return;
    }

    if (document.querySelector(".preTransition3C") !== null) {
        return;
    }

    let xPercent = (e.clientX / window.innerWidth) * 2 - 1;
    let yPercent = (e.clientY / window.innerHeight) * 8 - 4;

    let translateX = Math.max(-20, Math.min(20, xPercent));
    let translateY = Math.max(-15, Math.min(15, yPercent));

    imageGallery.style.transform = "translateX(" + translateX * 5 + "%) translateY(" + translateY + "%)";
});

function showNextImage() {
    if (imageGalleryIsAnimating) {
        return;
    }
    imageIndex++;
    if (imageIndex > 4) {
        imageIndex = 0;
    }
    document.querySelector(".activeCollection").style.translate = -20 * imageIndex + "%";

    hoveredMini = document.getElementById("i" + imageIndex);
    selectedMini = document.querySelector(".imageSelected");

    selectedMini.className = "miniImage";
    hoveredMini.className = "miniImage imageSelected";

    imageIndex = hoveredMini.id.split("i")[1];
    let border = document.querySelector(".border");
    border.style.transform = `translateX(${100 * imageIndex}%)`;
    updateImagePositions();
}

function showPreviousImage() {
    if (imageGalleryIsAnimating) {
        return;
    }
    imageIndex--;
    if (imageIndex < 0) {
        imageIndex = 4;
    }
    document.querySelector(".activeCollection").style.translate = -20 * imageIndex + "%";

    hoveredMini = document.getElementById("i" + imageIndex);
    selectedMini = document.querySelector(".imageSelected");

    selectedMini.className = "miniImage";
    hoveredMini.className = "miniImage imageSelected";

    imageIndex = hoveredMini.id.split("i")[1];

    let border = document.querySelector(".border");
    border.style.transform = `translateX(${100 * imageIndex}%)`;
    updateImagePositions();
}

let enlargedContainer = document.getElementById("EnlargedImageContainer");

let bigImages = document.querySelectorAll(".big-image");
bigImages.forEach((img, index) => {
    img.style.transform = `translateX(${index * 100}%)`;
});

function enlargeImage() {
    updateImagePositions();
    enlargedContainer.style.scale = "1";
}

enlargedContainer.onmousemove = function (event) {
    let rect = this.getBoundingClientRect();
    let x = event.clientX - rect.left;
    let y = event.clientY - rect.top;

    let circle;
    if (x < rect.width / 4) {
        circle = document.getElementById("LeftArrowCircleBig");
    } else if (x > (rect.width * 3) / 4) {
        circle = document.getElementById("RightArrowCircleBig");
    } else {
        circle = document.getElementById("ContractArrowCircleBig");
    }

    if (document.querySelector(".pagination:hover") !== null) {
        circle.style.transform = "scale(0)";
        return;
    }

    circle.style.transform = "scale(1)";
    circle.style.opacity = "1";
    circle.children[0].style.transform = "scale(1)";

    circle.style.left = x / 1 - circle.offsetWidth / 2 + "px";
    circle.style.top = y / 1 - circle.offsetWidth / 2 + "px";

    let otherArrows = document.querySelectorAll(".arrow:not(#" + "Big" + circle.id.substring(0, circle.id.length - 9) + ")");
    otherArrows.forEach(function (otherArrow) {
        otherArrowParent = document.getElementById(otherArrow.id.substring(3) + "CircleBig");
        if (otherArrowParent !== null) {
            otherArrowParent.style.opacity = "0";
            otherArrowParent.style.transform = "scale(1)";
            otherArrow.style.transform = "scale(0)";
        }
    });
};

enlargedContainer.onmouseenter = function (event) {
    document.getElementById("RightArrowCircleBig").style.transform = "scale(1)";
    document.getElementById("LeftArrowCircleBig").style.transform = "scale(1)";
};

enlargedContainer.onmouseleave = function (event) {
    document.getElementById("RightArrowCircleBig").style.transform = "scale(0)";
    document.getElementById("LeftArrowCircleBig").style.transform = "scale(0)";
};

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
    let imgs = document.querySelectorAll(".big-image");
    imgs.forEach(function (img) {
        img.style.transform = "translateX(" + -(imageIndex - 2) * 100 + "%)";
    });
    let border = document.querySelector(".big-border");
    border.style.transform = "translateX(" + 100 * imageIndex + "%)";
}

function contractImage() {
    enlargedContainer.style.scale = "0";
}
