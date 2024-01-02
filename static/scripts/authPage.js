const closeBtn = document.querySelectorAll("#closeIcon");
const eyeBtn = document.querySelectorAll("#eye");
const inputs = document.querySelectorAll("input");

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
