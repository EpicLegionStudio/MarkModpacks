const menuIcon = document.getElementById("viewMoreIcon");
const menuBackground = document.querySelector(".viewMoreIconBackground");
const titleTabs = document.querySelectorAll(".titleTab");
const profileTitleContainer = document.querySelector(".profileTitleContainer");
const menuBars = Array.from(menuIcon.children);
const settingsTab = document.getElementById("settingsTab");

menuIcon.onmouseenter = function () {
    const titleTabsWidth = document.getElementById("titleTabs").clientWidth;
    document.getElementById("titleTabs").style.right = `calc(1.75em + ${profileTitleContainer.clientWidth}px)`;
    menuBackground.style.width = `calc(4.5em + ${profileTitleContainer.clientWidth + titleTabsWidth}px)`;
    menuBars.forEach((bar) => {
        bar.classList.add("navArrow");
    });
    menuIcon.style.right = `calc(${titleTabsWidth}px)`;
    for (let i = 0; i < titleTabs.length; i++) {
        setTimeout(() => {
            titleTabs[i].style.transform = "translateY(0)";
        }, 100 * (titleTabs.length - i));
    }
};

menuBackground.onmouseleave = function () {
    menuBackground.style.width = `calc(4.5em + ${profileTitleContainer.clientWidth}px)`;
    menuBars.forEach((bar) => {
        bar.classList.remove("navArrow");
    });
    menuIcon.style.right = 0;
    for (let i = titleTabs.length - 1; i >= 0; i--) {
        setTimeout(() => {
            titleTabs[i].style.transform = "translateY(-100%)";
        }, 100 * i);
    }
};

// settingsTab.addEventListener("click", function () {
//     if (settingsTab.href === null || settingsTab.href === "") {
//         document.getElementById("settingsSignIn").classList.toggle("settingsActive");
//     }
// });
