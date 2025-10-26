// modal.js

document.addEventListener("DOMContentLoaded", function () {
  const modal = document.getElementById("modal");
  const openButtons = document.querySelectorAll("#openModal");
  const closeButton = document.getElementById("closeModal");

  // Відкрити модальне вікно
  openButtons.forEach(btn => {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      modal.classList.remove("hidden");
    });
  });

  // Закрити при натисканні на хрестик
  closeButton.addEventListener("click", function () {
    modal.classList.add("hidden");
  });

  // Закрити при кліку поза формою (miss click)
  window.addEventListener("click", function (e) {
    if (e.target === modal) {
      modal.classList.add("hidden");
    }
  });

  // Закрити при натисканні Escape
  window.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      modal.classList.add("hidden");
    }
  });
});
