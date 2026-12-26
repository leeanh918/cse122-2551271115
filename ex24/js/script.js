const msg = document.getElementById("selected-msg");
document.querySelectorAll(".plan-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    msg.textContent = "Bạn đã chọn gói: " + btn.dataset.plan + ".";
  });
});
