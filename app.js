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

console.log("TESTETTSTETTSTTES");