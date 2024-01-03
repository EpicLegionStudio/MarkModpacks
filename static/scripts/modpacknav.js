let selectedOption = 0;

function hoverOption(index) {
    const sliderLine = document.getElementById("Slider");
    sliderLine.style.left = `${index * 20}%`;
}

const slider = document.getElementById("sliderNav");

slider.addEventListener("mouseleave", function () {
    hoverOption(selectedOption);
});

let DLDownloadsText;
let DLVersionsText;
let BPDownloadsText;
let RINDownloadsText;
let RINVersionsText;
let WILDDownloadsText;
let WILDVersionsText;
let EGDownloadsText;

function fetchModpackData() {
    fetch("https://api.modrinth.com/v2/project/dying-light")
        .then((response) => response.json())
        .then((data) => {
            DLDownloadsText = data.downloads
                .toString()
                .replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",");
            DLVersionsText = data.game_versions.join("<br />");
            DLVersionsText += "<br />" + data.game_versions[0];
            changeTextDL();
            document.getElementById("LoadingScreen").style.display = "none";
        });
    fetch("https://api.cfwidget.com/508176")
        .then((response) => response.json())
        .then((data) => {
            console.log(data.versions);
            BPDownloadsText = data.downloads.total
                .toString()
                .replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",");
        });
    fetch("https://api.modrinth.com/v2/project/rinthed")
        .then((response) => response.json())
        .then((data) => {
            RINDownloadsText = data.downloads
                .toString()
                .replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",");
            RINVersionsText = data.game_versions.join(" · ");
        });
    fetch("https://api.modrinth.com/v2/project/wild")
        .then((response) => response.json())
        .then((data) => {
            WILDDownloadsText = data.downloads
                .toString()
                .replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",");
            WILDVersionsText = data.game_versions.join(" · ");
        });
    fetch("https://api.cfwidget.com/411167")
        .then((response) => response.json())
        .then((data) => {
            console.log(data.versions, "EG");
            EGDownloadsText = data.downloads.total
                .toString()
                .replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",");
        });
}

window.addEventListener("load", fetchModpackData);

let versionsScrollerIndex = 0;
function versionsScrollerFunction() {
    versionsScrollerIndex++;

    if (versionsScrollerIndex > 3) {
        versionsTextEl.style.transition = "none";
        versionsScrollerIndex = 0;
        versionsTextEl.style.transform = `translateY(${-versionsScrollerIndex}em)`;
        setTimeout(function () {
            versionsTextEl.style.transition = "transform 0.2s ease-in-out";
            versionsScrollerIndex++;
            versionsTextEl.style.transform = `translateY(${-versionsScrollerIndex}em)`;
        }, 10);
    } else {
        versionsTextEl.style.transition = "transform 0.2s ease-in-out";
        versionsTextEl.style.transform = `translateY(${-versionsScrollerIndex}em)`;
    }
}

const enlargedImageContainer = document.getElementById(
    "EnlargedImageContainer"
);

function setActive(clickedBtn) {
    const NavBtns = document.querySelectorAll(".navBtns");
    NavBtns.forEach((btn) => {
        // Unselect everyButton
        btn.classList.remove("selected");
    });

    // Select Only clicked btn
    clickedBtn.classList.add("selected");
}

const sliderBackgroundEl = document.getElementById("SliderBackground");
const versionsTextEl = document.getElementById("VersionsText");
let versionsScroller = setInterval(versionsScrollerFunction, 2000);

function changeDetails(
    selectedOptionIndex,
    title,
    summary,
    downloadText,
    versionText,
    prefix = "DL"
) {
    selectedOption = selectedOptionIndex;
    sliderBackgroundEl.style.left = `${selectedOptionIndex * 20}%`;

    versionsTextEl.style.transition = "none";

    setTimeout(function () {
        versionsTextEl.style.transform = `translateY(0em)`;
    }, 10);
    clearInterval(versionsScroller);

    document.getElementById("Title").innerHTML = title;
    document.getElementById("Summary").innerHTML = summary;

    document.getElementById("DownloadsText").textContent = "";
    versionsTextEl.textContent = "";
    document.getElementById("DownloadsText").textContent = downloadText;
    versionsTextEl.innerHTML = versionText;

    for (let i = 0; i < 5; i++) {
        console.log(imageGallery.children[i]);
        imageGallery.children[i].src = `../static/images/${
            prefix + (i + 1)
        }.png`;

        enlargedImageContainer.children[i].src = `../static/images/${
            prefix + (i + 1)
        }.png`;

        pagination.forEach(
            (pagination) =>
                (pagination.children[i].children[0].src = `../static/images/${
                    prefix + (i + 1)
                }.png`)
        );
    }
}

function changeTextDL() {
    changeDetails(
        0,
        "DYING LIGHT",
        `Hello Pilgrim! Welcome to Villedor, a once lavish city now in ruins due to the horrific Harran virus. You are a very good parkourist, which helps you dodge zombies and climb up buildings to escape near-death situations. You have tons of weapons in your arsenal to craft and use; for example, pipes, hammers, sticks, machetes, and the list goes on. Now it's your turn to go out there and defeat the zombies.`,
        DLDownloadsText,
        DLVersionsText,
        "DL"
    );
}

function changeTextBP() {
    changeDetails(
        1,
        "BRUHPAK 2",
        `Bruhpak2 has all the fun and silliness that players love, plus OG mods, magic, and a tech side for hardcore and veteran players. Tech-savvy people can now try automating anything with moving belts, tools powered by RF waves, computers, and even rockets and MISSLES!!! And builders, don't worry—I haven't forgotten about you! We have mods that let you make almost perfect buildings and brand-new decorations, right down to the smallest details!`,
        BPDownloadsText,
        "1.16.5",
        "BP"
    );
}

function changeTextRIN() {
    changeDetails(
        2,
        "RINTHED",
        `A labyrinth of mods. Labyrinth: Something extremely complex | the rinthed pack is a complex pack with all types of mods going into it. As it shows the best forge mods Modrinth has to offer and levels up with Modrinth community. As of right now im focused on dying light but I could resume this pack so stay tuned for updates on discord and such.`,
        RINDownloadsText,
        RINVersionsText
    );
}

function changeTextWILD() {
    changeDetails(
        3,
        "Wild",
        `Hello and welcome to the WILD, this modepack features the best mods from the WILD update for both Forge and Fabric! It brings tons of new things to do in this amazing update, such as custom building, QOL changes, bosses, and tons of new weapons to try out! Come and try this amazing pack. See ya there!`,
        WILDDownloadsText,
        WILDVersionsText
    );
}

function changeTextEG() {
    changeDetails(
        4,
        "EPICLY GALAXY",
        `The First, the OG, the Alpha, the Omega, Here is the first ever pack ever made by Mark. Made years ago when Twitch still owned CurseForge. This was a passion project made with my amigo Don (who is helping out the website as well!). Although it got its last update a while ago, you should still try it as it features a ton of things (mainly spacecraft) for 1.12.2. Thank you, everyone.`,
        "1.12.2",
        EGDownloadsText
    );
}
