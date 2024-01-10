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

document.querySelectorAll(".switchBtn").forEach((btn) => {
    btn.addEventListener("click", function () {
        document.querySelector("main").classList.toggle("switch");
    });
});

const signUpForm = document.getElementById("signUpForm");
const signInForm = document.getElementById("signInForm");

signUpForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const form = new FormData(document.getElementById("signUpForm"));
    if (form.get("password_1") !== form.get("password_2")) {
        alert("Passwords do not match!");
        return;
    }
    fetch("api/v1/users", {
        method: "POST",
        body: form,
    }).then((res) => {
        if (res.status === 200) {
            document.querySelector("main").classList.toggle("switch");
        } else if (res.status === 500) {
            alert("User exists! Maybe try signing in instead?");
        } else {
            alert("Error code" + res.status);
        }
    });
});

signInForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const form = new FormData(document.getElementById("signInForm"));
    fetch("api/v1/auth/login", {
        method: "POST",
        body: form,
    })
        .then((res) => res.json())
        .then((data) => {
            document.cookie = `user=${data.username}|${data.user_id}; path=/home;`;
            window.location.href = "/home";
        });
});
