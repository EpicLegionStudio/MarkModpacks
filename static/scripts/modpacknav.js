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
            DLDownloadsText = data.downloads.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",");
            DLVersionsText = data.game_versions.join("<br />");
            DLVersionsText += "<br />" + data.game_versions[0];
            changeTextDL();
            document.getElementById("LoadingScreen").style.display = "none";
        });
    fetch("https://api.cfwidget.com/508176")
        .then((response) => response.json())
        .then((data) => {
            BPDownloadsText = data.downloads.total.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",");
        });
    fetch("https://api.modrinth.com/v2/project/rinthed")
        .then((response) => response.json())
        .then((data) => {
            RINDownloadsText = data.downloads.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",");
            RINVersionsText = data.game_versions.join(" · ");
        });
    fetch("https://api.modrinth.com/v2/project/wild")
        .then((response) => response.json())
        .then((data) => {
            WILDDownloadsText = data.downloads.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",");
            WILDVersionsText = data.game_versions.join(" · ");
        });
    fetch("https://api.cfwidget.com/411167")
        .then((response) => response.json())
        .then((data) => {
            EGDownloadsText = data.downloads.total.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",");
        });
}

window.addEventListener("load", fetchModpackData);

let versionsScrollerIndex = 0;
function versionsScrollerFunction() {
    let versions = document.getElementById("VersionsText");
    versionsScrollerIndex++;

    if (versionsScrollerIndex > 3) {
        versions.style.transition = "none";
        versionsScrollerIndex = 0;
        versions.style.transform = `translateY(${-versionsScrollerIndex}em)`;
        setTimeout(function () {
            versions.style.transition = "transform 0.2s ease-in-out";
            versionsScrollerIndex++;
            versions.style.transform = `translateY(${-versionsScrollerIndex}em)`;
        }, 10);
    } else {
        versions.style.transition = "transform 0.2s ease-in-out";
        versions.style.transform = `translateY(${-versionsScrollerIndex}em)`;
    }
}

let versionsScroller = setInterval(versionsScrollerFunction, 2000);
const enlargedImageContainer = document.getElementById("EnlargedImageContainer");

function setActive(clickedBtn) {
    const NavBtns = document.querySelectorAll(".navBtns");
    NavBtns.forEach((btn) => {
        // Unselect everyButton
        btn.classList.remove("selected");
    });

    // Select Only clicked btn
    clickedBtn.classList.add("selected");
}

function changeTextDL(clickedBtn) {
    document.getElementById("SliderBackground").style.left = "0%";
    const versions = document.getElementById("VersionsText");
    versions.style.transition = "none";
    setTimeout(function () {
        versions.style.transform = `translateY(0em)`;
    }, 10);
    clearInterval(versionsScroller);
    versionsScroller = setInterval(versionsScrollerFunction, 2000);
    selectedOption = 0;
    document.getElementById("Title").innerHTML = "DYING LIGHT";
    document.getElementById("Summary").innerHTML =
        "Hello Pilgrim! Welcome to Villedor, a once lavish city now in ruins due to the horrific Harran virus. You are a very good parkourist, which helps you dodge zombies and climb up buildings to escape near-death situations. You have tons of weapons in your arsenal to craft and use; for example, pipes, hammers, sticks, machetes, and the list goes on. Now it's your turn to go out there and defeat the zombies.";
    document.getElementById("DownloadsText").textContent = "";
    document.getElementById("VersionsText").textContent = " ";
    document.getElementById("DownloadsText").textContent = DLDownloadsText;
    document.getElementById("VersionsText").innerHTML = DLVersionsText;
    for (let i = 0; i < 5; i++) {
        imageGallery.children[i].src = `../static/images/DL${i + 1}.png`;
        enlargedImageContainer.children[i].src = `../static/images/DL${i + 1}.png`;
        pagination.forEach((pagination) => (pagination.children[i].children[0].src = `../static/images/DL${i + 1}.png`));
    }
    updateDownloadButton("https://modrinth.com/modpack/dying-light");
}

function changeTextBP(clickedBtn) {
    document.getElementById("SliderBackground").style.left = "20%";
    const versions = document.getElementById("VersionsText");
    versions.style.transition = "none";
    setTimeout(function () {
        versions.style.transform = `translateY(0em)`;
    }, 10);
    clearInterval(versionsScroller);
    selectedOption = 1;
    document.getElementById("Title").innerHTML = "BRUHPAK 2";
    document.getElementById("Summary").innerHTML =
        "Bruhpak2 has all the fun and silliness that players love, plus OG mods, magic, and a tech side for hardcore and veteran players. Tech-savvy people can now try automating anything with moving belts, tools powered by RF waves, computers, and even rockets and MISSLES!!! And builders, don't worry—I haven't forgotten about you! We have mods that let you make almost perfect buildings and brand-new decorations, right down to the smallest details!";
    document.getElementById("DownloadsText").textContent = "";
    document.getElementById("VersionsText").textContent = "1.16.5";
    document.getElementById("DownloadsText").textContent = BPDownloadsText;
    for (let i = 0; i < 5; i++) {
        imageGallery.children[i].src = `../static/images/BP${i + 1}.png`;
        enlargedImageContainer.children[i].src = `../static/images/BP${i + 1}.png`;
        pagination.forEach((pagination) => (pagination.children[i].children[0].src = `../static/images/BP${i + 1}.png`));
    }
    updateDownloadButton("https://www.curseforge.com/minecraft/modpacks/bruhpak-2");
}

function changeTextRIN(clickedBtn) {
    document.getElementById("SliderBackground").style.left = "40%";
    const versions = document.getElementById("VersionsText");
    versions.style.transition = "none";
    setTimeout(function () {
        versions.style.transform = `translateY(0em)`;
    }, 10);
    clearInterval(versionsScroller);
    selectedOption = 2;
    document.getElementById("Title").innerHTML = "RINTHED";
    document.getElementById("Summary").innerHTML =
        "A labyrinth of mods. Labyrinth: Something extremely complex | the rinthed pack is a complex pack with all types of mods going into it. As it shows the best forge mods Modrinth has to offer and levels up with Modrinth community. As of right now im focused on dying light but I could resume this pack so stay tuned for updates on discord and such.";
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
    document.getElementById("Title").innerHTML = "WILD";
    document.getElementById("Summary").innerHTML =
        "Hello and welcome to the WILD, this modepack features the best mods from the WILD update for both Forge and Fabric! It brings tons of new things to do in this amazing update, such as custom building, QOL changes, bosses, and tons of new weapons to try out! Come and try this amazing pack. See ya there!";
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
    document.getElementById("Title").innerHTML = "EPICLY GALAXY";
    document.getElementById("Summary").innerHTML =
        "The First, the OG, the Alpha, the Omega, Here is the first ever pack ever made by Mark. Made years ago when Twitch still owned CurseForge. This was a passion project made with my amigo Don (who is helping out the website as well!). Although it got its last update a while ago, you should still try it as it features a ton of things (mainly spacecraft) for 1.12.2. Thank you, everyone.";
    document.getElementById("DownloadsText").textContent = "";
    document.getElementById("VersionsText").textContent = "1.12.2";
    document.getElementById("DownloadsText").textContent = EGDownloadsText;
    updateDownloadButton("https://www.curseforge.com/minecraft/modpacks/epic-yeeto");
}

function updateDownloadButton(link) {}
