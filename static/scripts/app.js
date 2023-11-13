bannerZoom();

// This part of the code handles the color of the navbar links 
const all_section_links = document.querySelectorAll(".navbarlinks_unselected, .navbarlinks_selected");

for (let i = 0; i < all_section_links.length; i++) {
    all_section_links[i].addEventListener("click", function () {
        latch_state(all_section_links[i], "navbarlinks_unselected", "navbarlinks_selected")
    });
}

function latch_state(newselect, normal_class, selected_class) {
    const mylist = document.getElementsByClassName(selected_class);
    for (element of mylist) {
        element.className = `${normal_class}`;
    }
    newselect.className = `${selected_class}`;
}

// This part of the code handles the zooming of the hero page, 
// you can change the value of the scroll_value divider to modify the zooming speed
window.addEventListener("scroll", bannerZoom);
window.addEventListener("resize", bannerZoom);

function bannerZoom() {
    let scroll_value = document.documentElement.scrollTop;
    let banner = document.getElementById("banner");
    let zoom_value = (scroll_value / 15);
    if (scroll_value <= 1000) {
        banner.style.backgroundSize = `auto ${zoom_value + correction()}%`;
    }
}

// This part is needed to make sure people with wide screens 
// will not get blank margins on the sides of the banner 
function correction() {
    let page_height = window.innerHeight;
    let page_width = window.innerWidth;

    let min_height = Math.floor((107 * page_width) / 192);
    let extra = min_height - page_height;
    let correction_value = 100;
    if (extra > 0) {
        correction_value = Math.floor(min_height * 100 / page_height);
    }
    return correction_value;
}

//This part controls the second navbar of the website 

const option_buttons = document.querySelectorAll(".opt_unselect, .opt_select");

for (let i = 0; i < option_buttons.length; i++) {
    option_buttons[i].addEventListener("click", function () {
        latch_state(option_buttons[i], "opt_unselect", "opt_select")
    });
}

function change_textDL(){
    document.getElementById('Title')
    .innerHTML="Dying Light";
}
     
function change_textBP(){
    document.getElementById('Title')
    .innerHTML="BruhPak 2";
}
// function change_textDL() {
// document.getElementById("DL").innerHTML= "Dying Light";
// document.getElementById("DLSum").innerHTML = "a";
// }