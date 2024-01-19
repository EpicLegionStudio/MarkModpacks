function clickPFPTransition(index, newPFP) {
    let dot = document.getElementById("profilePaginationLine");
    let oldPFP = document.querySelector(".pfpSelected");
    oldPFP.classList.remove("pfpSelected");
    newPFP.classList.add("pfpSelected");
    dot.style.right = `${index * 4}em`;
    changeBio(5 - index);
}

function changeBio(index) {
    let profile = document.querySelector(".profile");
    profile.style.left = `${-index * 100}vw`;
}
