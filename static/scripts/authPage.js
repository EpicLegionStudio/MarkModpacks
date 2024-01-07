const closeBtn = document.querySelectorAll("#closeIcon");
const eyeBtn = document.querySelectorAll("#eye");
const inputs = document.querySelectorAll("input");

const passwordInputs = document.querySelectorAll('input[type="password"]');

inputs.forEach((input, index) => {
    input.addEventListener("input", (e) => {
        if (e.target.value === "") {
            closeBtn[index].classList.add("hide");
        }
        if (e.target.value) {
            closeBtn[index].classList.remove("hide");
        }
    });
});
passwordInputs.forEach((input, index) => {
    input.addEventListener("input", (e) => {
        if (e.target.value === "") {
            eyeBtn[index].classList.add("hide");
        }
        if (e.target.value) {
            eyeBtn[index].classList.remove("hide");
        }
    });
});

document.querySelectorAll(".signUpLink").forEach((btn) => {
    btn.addEventListener("click", function () {
        document.querySelector(".mainContainer").classList.toggle("switch");
    });
});
