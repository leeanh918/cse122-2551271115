function setTwoDigits(id1, id2, value) {
  const tens = Math.floor(value / 10);
  const ones = value % 10;
  const el1 = document.getElementById(id1);
  const el2 = document.getElementById(id2);
  el1.src = "images/digit-" + tens + ".gif";
  el1.alt = String(tens);
  el2.src = "images/digit-" + ones + ".gif";
  el2.alt = String(ones);
}

function updateClock() {
  const now = new Date();
  const h = now.getHours();
  const m = now.getMinutes();
  const s = now.getSeconds();

  setTwoDigits("h1", "h2", h);
  setTwoDigits("m1", "m2", m);
  setTwoDigits("s1", "s2", s);

  let msg = "Chào buổi tối";
  if (h < 12) msg = "Chào buổi sáng";
  else if (h < 18) msg = "Chào buổi chiều";
  document.getElementById("greeting").textContent = msg;
}

updateClock();
setInterval(updateClock, 1000);
