document.querySelectorAll(".the-ky-quan").forEach(function (card) {
  card.addEventListener("click", function () {
    document.querySelectorAll(".the-ky-quan").forEach(function (c) {
      c.classList.remove("active");
    });
    card.classList.add("active");
  });
});
