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
    if (document.cookie.includes("user")) {
        const username = document.cookie.split("user=")[1].split("|")[0];
        const userId = document.cookie.split("user=")[1].split("|")[1];
        document.getElementById("profileSignInUsername").innerHTML = username;
        document.getElementById("ProfilePFP").children[0].src = `http://127.0.0.1:5000/api/v1/users/${userId}/profile-pictures`;
        document.getElementById("selfCommentUsername").innerHTML = "Signed in as " + username;
    }
    document.querySelector(".viewMoreIconBackground").style.width = `calc(4.5em + ${document.querySelector(".profileTitleContainer").clientWidth}px)`;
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

function setActive(clickedBtn) {
    const NavBtns = document.querySelectorAll(".navBtns");
    NavBtns.forEach((btn) => {
        btn.classList.remove("selected");
    });

    clickedBtn.classList.add("selected");
}

let modpackNavIsAnimating = false;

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

    for (let i = 0; i < 5; i++) {
        imageGallery.children[i].src = `../static/images/${prefix + (i + 1)}.png`;

        enlargedImageContainer.children[i].src = `../static/images/${prefix + (i + 1)}.png`;

        pagination.forEach((pagination) => (pagination.children[i].children[0].src = `../static/images/${prefix + (i + 1)}.png`));
    }

    versionsTextEl.style.transform = `translateY(0em)`;
}
