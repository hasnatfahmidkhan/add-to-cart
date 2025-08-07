const addbtn = document.querySelectorAll(".addToCart");
console.log(addbtn);
addbtn.forEach((btn) => {
  btn.addEventListener("click", () => {
    alertBox.classList.add("show");
    alertBox.classList.remove("hide");
    // Hide the alert 3 seconds after it's shown
    setTimeout(() => {
      alertBox.classList.add("hide");
      alertBox.classList.remove("show");
    }, 2000); // 3s delay + 3s visible = 6s
  });
});
