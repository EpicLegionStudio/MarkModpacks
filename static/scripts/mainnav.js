const menuIcon = document.getElementById("viewMoreIcon");
const menuBackground = document.querySelector(".viewMoreIconBackground");
const titleTabs = document.querySelectorAll(".titleTab");

menuBackground.onmouseenter = function () {
    const titleTabsWidth = document.getElementById("titleTabs").clientWidth;
    menuBackground.style.width = `calc(13.5em + ${titleTabsWidth}px)`;
    for (let i = 0; i < titleTabs.length; i++) {
        setTimeout(() => {
            titleTabs[i].style.transform = "translateY(0)";
        }, 100 * (titleTabs.length - i));
    }
};

menuBackground.onmouseleave = function () {
    menuBackground.style.width = "13.5em";
    for (let i = titleTabs.length - 1; i >= 0; i--) {
        setTimeout(() => {
            titleTabs[i].style.transform = "translateY(-100%)";
        }, 100 * i);
    }
};