const teamSection = document.querySelector(".team-section");
const teamSectionCursor = document.getElementById("team-section-cursor");

teamSection.addEventListener("mousemove", function (e) {
    let x = e.pageX;
    let y = e.pageY;
    let cursor = teamSectionCursor;
    let radius = cursor.offsetWidth / 2;
    cursor.style.left = x - radius + "px";
    cursor.style.top = y - radius + "px";
    let profilePics = document.querySelectorAll(".profilePaginationContainer:hover");
    if (profilePics.length > 0) {
        cursor.style.scale = "0";
    } else {
        cursor.style.scale = "1";
    }
});

teamSection.addEventListener("mouseleave", function () {
    let cursor = teamSectionCursor;
    cursor.style.scale = "0";
});

teamSection.addEventListener("mouseenter", function () {
    let cursor = teamSectionCursor;
    cursor.style.scale = "1";
});

function clickPFPTransition(index, newPFP) {
    let dot = document.getElementById("profilePaginationLine");
    let oldPFP = document.querySelector(".pfpSelected");
    oldPFP.classList.remove("pfpSelected");
    newPFP.classList.add("pfpSelected");
    dot.style.right = `${index * 4}em`;
    changeBio(4 - index);
}

function changeBio(index) {
    let profile = document.querySelector(".profile");
    profile.style.left = `${-index * 100}vw`;
}
