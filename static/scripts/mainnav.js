const menuIcon = document.getElementById("viewMoreIcon");
const menuBackground = document.querySelector(".viewMoreIconBackground");
const titleTabs = document.querySelectorAll(".titleTab");
const profileTitleContainer = document.querySelector(".profileTitleContainer");

menuIcon.onmouseenter = function () {
    const titleTabsWidth = document.getElementById("titleTabs").clientWidth;
    document.getElementById("titleTabs").style.right = `calc(4.5em + ${profileTitleContainer.clientWidth}px)`;
    menuBackground.style.width = `calc(4.5em + ${profileTitleContainer.clientWidth + titleTabsWidth}px)`;
    for (let i = 0; i < titleTabs.length; i++) {
        setTimeout(() => {
            titleTabs[i].style.transform = "translateY(0)";
        }, 100 * (titleTabs.length - i));
    }
};

menuBackground.onmouseleave = function () {
    menuBackground.style.width = `calc(4.9em + ${profileTitleContainer.clientWidth}px)`;
    for (let i = titleTabs.length - 1; i >= 0; i--) {
        setTimeout(() => {
            titleTabs[i].style.transform = "translateY(-100%)";
        }, 100 * i);
    }
};