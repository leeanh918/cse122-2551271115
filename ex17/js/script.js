function setStatus(inputEl, isValid, message) {
  const field = inputEl.closest(".field");
  const msgEl = field.querySelector(".msg");
  field.classList.remove("ok", "err");
  field.classList.add(isValid ? "ok" : "err");
  msgEl.textContent = message;
  return isValid;
}

document.getElementById("reg-form").addEventListener("submit", function (e) {
  const nameEl = document.getElementById("fullname");
  const emailEl = document.getElementById("email");
  const passEl = document.getElementById("password");
  const confEl = document.getElementById("confirm");

  const ok1 = setStatus(
    nameEl,
    nameEl.value.trim().length > 0,
    nameEl.value.trim().length > 0 ? "✓ Hợp lệ" : "✗ Họ tên không được để trống"
  );

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const ok2 = setStatus(
    emailEl,
    emailRegex.test(emailEl.value.trim()),
    emailRegex.test(emailEl.value.trim()) ? "✓ Hợp lệ" : "✗ Email không hợp lệ (thiếu tên miền)"
  );

  const ok3 = setStatus(
    passEl,
    passEl.value.length >= 6,
    passEl.value.length >= 6 ? "✓ Hợp lệ" : "✗ Mật khẩu phải có ít nhất 6 ký tự"
  );

  const ok4 = setStatus(
    confEl,
    confEl.value.length >= 6 && confEl.value === passEl.value,
    confEl.value.length >= 6 && confEl.value === passEl.value ? "✓ Hợp lệ" : "✗ Mật khẩu xác nhận không khớp"
  );

  if (!(ok1 && ok2 && ok3 && ok4)) {
    e.preventDefault();
  } else {
    e.preventDefault();
    alert("Đăng ký thành công!");
  }
});
