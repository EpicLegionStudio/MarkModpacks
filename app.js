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

window.addEventListener("scroll", heroZoom);
function heroZoom() {
    let scroll_value = document.documentElement.scrollTop;
    let banner = document.getElementById("banner");
    if (scroll_value <= 1000) {
        banner.style.backgroundSize = `auto ${100+(scroll_value/30)}%`;
    }
}