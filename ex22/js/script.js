const toggleBtn = document.getElementById("theme-toggle");
const statusText = document.getElementById("theme-status");

toggleBtn.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("toi");
  toggleBtn.setAttribute("aria-pressed", String(isDark));
  statusText.textContent = isDark
    ? "Đây là giao diện ở chế độ TỐI (đang bật)."
    : "Đây là giao diện ở chế độ SÁNG (đang bật).";
});
