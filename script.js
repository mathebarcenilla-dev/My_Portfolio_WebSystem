// Show the current year in the footer
document.getElementById("year").textContent = new Date().getFullYear();

// "Copy" buttons on the Contact page
document.querySelectorAll(".copy").forEach(function (button) {
  button.addEventListener("click", function () {
    navigator.clipboard.writeText(button.dataset.copy)
      .then(function () { button.textContent = "Copied!"; })
      .catch(function () { button.textContent = "Copy failed"; })
      .finally(function () {
        setTimeout(function () { button.textContent = "Copy"; }, 1500);
      });
  });
});
