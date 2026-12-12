// Loads the featured modpacks from data/modpacks.json into dataArr (modpacknav.js),
// shows the first one, then fills in live download counts in the background.

const withCommas = (n) => n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");

function showIfSelected(pack) {
    if (selectedOption !== pack.selectedOptionIndex) return;
    DownloadTextEl.textContent = pack.downloadText;
    versionsTextEl.innerHTML = pack.versionText;
}

function loadLiveStats(pack) {
    const { source, id, versionSeparator } = pack.stats;
    const url = source === "modrinth" ? `https://api.modrinth.com/v2/project/${id}` : `https://api.cfwidget.com/${id}`;
    fetch(url)
        .then((res) => res.json())
        .then((data) => {
            if (source === "modrinth") {
                pack.downloadText = withCommas(data.downloads);
                pack.versionText = data.game_versions.join(versionSeparator);
            } else {
                pack.downloadText = withCommas(data.downloads.total);
            }
            showIfSelected(pack);
        })
        .catch(() => {}); // Offline: the pack still shows without its download count.
}

window.addEventListener("load", () => {
    fetch("data/modpacks.json")
        .then((res) => res.json())
        .then((packs) => {
            dataArr.push(...packs);
            changeDetails(dataArr[0], true);
            dataArr.forEach(loadLiveStats);
        })
        .catch((err) => console.error("Could not load data/modpacks.json", err))
        .finally(init);
});
