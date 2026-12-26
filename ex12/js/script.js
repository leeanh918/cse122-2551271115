const THU = [
  "Chủ nhật", "Thứ hai", "Thứ ba", "Thứ tư",
  "Thứ năm", "Thứ sáu", "Thứ bảy"
];

function getGreeting(hour) {
  if (hour < 12) return "Chào buổi sáng!";
  if (hour < 18) return "Chào buổi chiều!";
  return "Chào buổi tối!";
}

function renderCalendar() {
  const d = parseInt(document.getElementById("inp-day").value, 10);
  const m = parseInt(document.getElementById("inp-month").value, 10);
  const y = parseInt(document.getElementById("inp-year").value, 10);
  const dateObj = new Date(y, m - 1, d);
  if (Number.isNaN(dateObj.getTime()) || dateObj.getDate() !== d || dateObj.getMonth() !== m - 1) {
    alert("Ngày tháng năm không hợp lệ!");
    return;
  }
  document.getElementById("cal-year").textContent = dateObj.getFullYear();
  document.getElementById("cal-month").textContent = "Tháng " + (dateObj.getMonth() + 1);
  document.getElementById("cal-day").textContent = dateObj.getDate();
  document.getElementById("cal-weekday").textContent = THU[dateObj.getDay()];
  document.getElementById("cal-greeting").textContent = getGreeting(new Date().getHours());
}

document.getElementById("cal-form").addEventListener("submit", function (e) {
  e.preventDefault();
  renderCalendar();
});

renderCalendar();
