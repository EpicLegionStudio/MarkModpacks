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

function change_textDL() {
    document.getElementById('Title')
        .innerHTML = "Dying Light";
    document.getElementById('Summery')
        .innerHTML = "Hello Pilgrim! Welcome to Villedor, a once lavish city now in ruins due to the horrific Harran virus. You are very capable of surviving in such a town, though, as you have many techniques up your alley! You are a very good parkourist, with many moves to dodge zombies and climb up buildings to escape those near-death situations. Finally, you have tons of weapons in your arsenal to craft and use; for example, pipes, hammers, sticks, machetes, and the list goes on. Now it's your turn to go out there and defeat the zombies.";
}

function change_textBP() {
    document.getElementById('Title')
        .innerHTML = "BruhPak 2";
    document.getElementById('Summery')
        .innerHTML = "Bruhpak2 has all the fun and silliness that players love, plus OG Mods, magic, and a tech side for hardcore and veteran players, We fixed some bugs in the game that Mojang hadn't fixed yet, With the Caves and Cliff Update, we don't need to add any cave generation mods because Minecraft already has them! But they still need places to loot and look around, so we added a lot of caves and dungeons for you to keep exploring! Tech-savvy people can now try automating anything with moving belts, Tools powered by RF waves, computers, and even rockets and MISSLES!!! And builders, don't worry—I haven't forgotten about you! We have mods that let you make almost perfect buildings and brand-new decorations, right down to the smallest details!";
}
function change_textRIN() {
    document.getElementById('Title')
        .innerHTML = "Rinthed";
    document.getElementById('Summery')
        .innerHTML = "A modpack thats full of loved mods made by Modrith.";
}
function change_textWILD() {
    document.getElementById('Title')
        .innerHTML = "WILD";
    document.getElementById('Summery')
        .innerHTML = "Bruhpak2 has all the fun and silliness that players love, plus OG Mods, magic, and a tech side for hardcore and veteran players, We fixed some bugs in the game that Mojang hadn't fixed yet, With the Caves and Cliff Update, we don't need to add any cave generation mods because Minecraft already has them! But they still need places to loot and look around, so we added a lot of caves and dungeons for you to keep exploring! Tech-savvy people can now try automating anything with moving belts, Tools powered by RF waves, computers, and even rockets and MISSLES!!! And builders, don't worry—I haven't forgotten about you! We have mods that let you make almost perfect buildings and brand-new decorations, right down to the smallest details!";
}
function change_textEPIC() {
    document.getElementById('Title')
        .innerHTML = "BruhPak 2";
    document.getElementById('Summery')
        .innerHTML = "Bruhpak2 has all the fun and silliness that players love, plus OG Mods, magic, and a tech side for hardcore and veteran players, We fixed some bugs in the game that Mojang hadn't fixed yet, With the Caves and Cliff Update, we don't need to add any cave generation mods because Minecraft already has them! But they still need places to loot and look around, so we added a lot of caves and dungeons for you to keep exploring! Tech-savvy people can now try automating anything with moving belts, Tools powered by RF waves, computers, and even rockets and MISSLES!!! And builders, don't worry—I haven't forgotten about you! We have mods that let you make almost perfect buildings and brand-new decorations, right down to the smallest details!";
}
// function change_textDL() {
// document.getElementById("DL").innerHTML= "Dying Light";
// document.getElementById("DLSum").innerHTML = "a";
// }