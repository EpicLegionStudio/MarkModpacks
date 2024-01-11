let imageIndex = 0;
let imageGallery = document.getElementById("ImageGallery");
const imageContainer = document.querySelector(".imageContainer");

let imageGalleryIsAnimating = false;

imageGallery.addEventListener("transitionend", function () {
    imageGalleryIsAnimating = false;
});

imageGallery.addEventListener("transitionstart", function () {
    imageGalleryIsAnimating = true;
});

imageGallery.addEventListener("transitioncancel", function () {
    imageGalleryIsAnimating = false;
});

function changeSelectedImage() {
    hoveredMini = document.querySelector(".miniImage:hover");
    selectedMini = document.querySelector(".imageSelected");

    if (hoveredMini === selectedMini || imageGalleryIsAnimating) {
        return;
    }

    if (hoveredMini === null) {
        if (document.querySelector(".circle:hover").id === "LeftArrowCircle") {
            index = selectedMini.id.split("i")[1];
            index--;
            if (index < 0) {
                index = 4;
            }
        } else if (document.querySelector(".circle:hover").id === "RightArrowCircle") {
            index = selectedMini.id.split("i")[1];
            index++;
            if (index > 4) {
                index = 0;
            }
        } else {
            return;
        }
        hoveredMini = document.getElementById("i" + index);
    }

    selectedMini.className = "miniImage";
    hoveredMini.className = "miniImage imageSelected";

    imageIndex = hoveredMini.id.split("i")[1] - 1;
    showNextImage();

    let border = document.querySelector(".border");
    border.style.transform = `translateX(${100 * imageIndex}%)`;
    let bigBorder = document.querySelector(".big-border");
    bigBorder.style.transform = `translateX(${100 * imageIndex}%)`;
}

let pagination = document.querySelectorAll(".pagination");

// Cursor follow thing
imageContainer.addEventListener("mousemove", function (e) {
    if (document.querySelectorAll(".transition3C").length > 0) {
        document.querySelectorAll(".circle").forEach(function (circle) {
            circle.style.transform = "scale(0)";
        });
        return;
    }
    let circle;
    let rect = imageContainer.getBoundingClientRect();
    if (e.clientX - rect.left < rect.width / 4) {
        circle = document.querySelector("#LeftArrowCircle");
    } else if (e.clientX - rect.left > (rect.width * 3) / 4) {
        circle = document.querySelector("#RightArrowCircle");
    } else {
        circle = document.querySelector("#ExpandArrowCircle");
    }
    if (document.querySelector(".pagination:hover") !== null) {
        circle.style.transform = "scale(0)";
        return;
    }
    let style = window.getComputedStyle(imageContainer);
    let transform = style.getPropertyValue("transform");

    let scale = 1;
    if (transform && transform !== "none") {
        let values = transform.split("(")[1].split(")")[0].split(",");
        scale = values[0];
    }
    let arrow = circle.children[0];
    arrow.style.transform = "scale(1)";
    circle.style.opacity = "1";
    circles = document.querySelectorAll(".circle");
    circles.forEach(function (circle) {
        if (!circle.id.includes("Big")) {
            circle.style.transform = "scale(1)";
        }
    });
    circle.style.transform = "scale(1)";
    circle.style.left = (e.clientX - rect.left) / scale - circle.offsetWidth / 2 + "px";
    circle.style.top = (e.clientY - rect.top) / scale - circle.offsetWidth / 2 + "px";
    otherArrows = document.querySelectorAll(".arrow:not(#" + circle.id.substring(0, circle.id.length - 6) + ")");
    otherArrows.forEach(function (otherArrow) {
        otherArrowParent = document.getElementById(otherArrow.id + "Circle");
        if (otherArrowParent !== null) {
            otherArrowParent.style.opacity = "0";
            otherArrow.style.transform = "scale(0)";
        }
    });
});

imageContainer.addEventListener("mouseleave", function (e) {
    let circle;
    let rect = imageContainer.getBoundingClientRect();
    if (e.clientX - rect.left < rect.width / 4) {
        circle = document.getElementById("LeftArrowCircle");
    } else if (e.clientX - rect.left > (rect.width * 3) / 4) {
        circle = document.getElementById("RightArrowCircle");
    } else {
        circle = document.getElementById("ExpandArrowCircle");
    }
    circle.style.transform = "scale(0)";

    let imageGallery = document.querySelector("#ImageGallery");
    imageGallery.classList.add("transition");
    setTimeout(function () {
        imageGallery.classList.remove("transition");
    }, 500);
    return;
});

imageContainer.addEventListener("mouseenter", function (e) {
    if (document.querySelectorAll(".transition3C").length > 0) {
        document.querySelectorAll(".circle").forEach(function (circle) {
            circle.style.transform = "scale(0)";
        });
        return;
    }
    let circle;
    let rect = imageContainer.getBoundingClientRect();
    if (e.clientX - rect.left < rect.width / 4) {
        circle = document.getElementById("LeftArrowCircle");
    } else if (e.clientX - rect.left > (rect.width * 3) / 4) {
        circle = document.getElementById("RightArrowCircle");
    } else {
        circle = document.getElementById("ExpandArrowCircle");
    }
    circle.style.transform = "scale(1)";
});

document.addEventListener("mousemove", function (e) {
    let imageGallery = document.querySelector("#ImageGallery");
    if (document.querySelectorAll(".transition3C").length > 0) {
        return;
    }
    if (document.querySelector(".imageContainer:hover") != null) {
        imageGallery.classList.add("reset");
        imageGallery.style.transform = "translateX(0%) translateY(0%)";
        setTimeout(function () {
            imageGallery.classList.remove("reset");
        }, 300);
        return;
    }

    if (document.querySelector(".preTransition3C") !== null) {
        return;
    }

    let xPercent = (e.clientX / window.innerWidth) * 2 - 1;
    let yPercent = (e.clientY / window.innerHeight) * 8 - 4;

    let translateX = Math.max(-20, Math.min(20, xPercent));
    let translateY = Math.max(-15, Math.min(15, yPercent));

    imageGallery.style.transform = "translateX(" + translateX + "%) translateY(" + translateY + "%)";
});

function showNextImage() {
    if (imageGalleryIsAnimating) {
        return;
    }
    imageIndex++;
    if (imageIndex > 4) {
        imageIndex = 0;
    }
    imageGallery.style.translate = -(imageIndex - 2) * 26 + "%";

    hoveredMini = document.getElementById("i" + imageIndex);
    selectedMini = document.querySelector(".imageSelected");

    selectedMini.className = "miniImage";
    hoveredMini.className = "miniImage imageSelected";

    imageIndex = hoveredMini.id.split("i")[1];
    let border = document.querySelector(".border");
    border.style.transform = `translateX(${100 * imageIndex}%)`;
    updateImagePositions();
}

function showPreviousImage() {
    if (imageGalleryIsAnimating) {
        return;
    }
    imageIndex--;
    if (imageIndex < 0) {
        imageIndex = 4;
    }
    imageGallery.style.translate = -(imageIndex - 2) * 26 + "%";

    hoveredMini = document.getElementById("i" + imageIndex);
    selectedMini = document.querySelector(".imageSelected");

    selectedMini.className = "miniImage";
    hoveredMini.className = "miniImage imageSelected";

    imageIndex = hoveredMini.id.split("i")[1];

    let border = document.querySelector(".border");
    border.style.transform = `translateX(${100 * imageIndex}%)`;
    updateImagePositions();
}

let enlargedContainer = document.getElementById("EnlargedImageContainer");

let bigImages = document.querySelectorAll(".big-image");
bigImages.forEach((img, index) => {
    img.style.transform = `translateX(${index * 100}%)`;
});

function enlargeImage() {
    updateImagePositions();
    enlargedContainer.style.scale = "1";
}

enlargedContainer.onmousemove = function (event) {
    let rect = this.getBoundingClientRect();
    let x = event.clientX - rect.left;
    let y = event.clientY - rect.top;

    let circle;
    if (x < rect.width / 4) {
        circle = document.getElementById("LeftArrowCircleBig");
    } else if (x > (rect.width * 3) / 4) {
        circle = document.getElementById("RightArrowCircleBig");
    } else {
        circle = document.getElementById("ContractArrowCircleBig");
    }

    if (document.querySelector(".pagination:hover") !== null) {
        circle.style.transform = "scale(0)";
        return;
    }

    circle.style.transform = "scale(1)";
    circle.style.opacity = "1";
    circle.children[0].style.transform = "scale(1)";

    circle.style.left = x / 1 - circle.offsetWidth / 2 + "px";
    circle.style.top = y / 1 - circle.offsetWidth / 2 + "px";

    let otherArrows = document.querySelectorAll(".arrow:not(#" + "Big" + circle.id.substring(0, circle.id.length - 9) + ")");
    otherArrows.forEach(function (otherArrow) {
        otherArrowParent = document.getElementById(otherArrow.id.substring(3) + "CircleBig");
        if (otherArrowParent !== null) {
            otherArrowParent.style.opacity = "0";
            otherArrowParent.style.transform = "scale(1)";
            otherArrow.style.transform = "scale(0)";
        }
    });
};

enlargedContainer.onmouseenter = function (event) {
    document.getElementById("RightArrowCircleBig").style.transform = "scale(1)";
    document.getElementById("LeftArrowCircleBig").style.transform = "scale(1)";
};

enlargedContainer.onmouseleave = function (event) {
    document.getElementById("RightArrowCircleBig").style.transform = "scale(0)";
    document.getElementById("LeftArrowCircleBig").style.transform = "scale(0)";
};

function nextEnlargedImage() {
    imageIndex++;
    if (imageIndex > 4) {
        imageIndex = 0;
    }
    updateImagePositions();
}

function previousEnlargedImage() {
    imageIndex--;
    if (imageIndex < 0) {
        imageIndex = 4;
    }
    updateImagePositions();
}

function updateImagePositions() {
    let imgs = document.querySelectorAll(".big-image");
    imgs.forEach(function (img) {
        img.style.transform = "translateX(" + -(imageIndex - 2) * 100 + "%)";
    });
    let border = document.querySelector(".big-border");
    border.style.transform = "translateX(" + 100 * imageIndex + "%)";
}

function contractImage() {
    enlargedContainer.style.scale = "0";
}