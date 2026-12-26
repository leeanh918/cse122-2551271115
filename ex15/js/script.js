let expression = "";
const exprEl = document.getElementById("expr");
const resultEl = document.getElementById("result");

function formatDisplay(raw) {
  return raw.replace(/\*/g, " × ").replace(/\//g, " ÷ ").replace(/-/g, " − ").replace(/\+/g, " + ");
}

function calculate() {
  if (!expression) return;
  try {
    const sanitized = expression.replace(/%/g, "/100");
    if (!/^[0-9+\-*/().\s]+$/.test(sanitized)) throw new Error("Invalid");
    const val = Function('"use strict"; return (' + sanitized + ')')();
    if (!Number.isFinite(val)) throw new Error("Math error");
    resultEl.textContent = Number(val.toFixed(8)).toString();
  } catch (err) {
    resultEl.textContent = "Lỗi";
  }
}

document.getElementById("keypad").addEventListener("click", function (e) {
  const btn = e.target.closest("button");
  if (!btn) return;
  const val = btn.dataset.val;
  const act = btn.dataset.act;

  if (act === "clear") {
    expression = "";
    exprEl.textContent = "0";
    resultEl.textContent = "0";
  } else if (act === "eq") {
    calculate();
  } else if (act === "paren") {
    const openCount = (expression.match(/\(/g) || []).length;
    const closeCount = (expression.match(/\)/g) || []).length;
    expression += openCount > closeCount && /[0-9)]$/.test(expression) ? ")" : "(";
    exprEl.textContent = formatDisplay(expression);
  } else if (val) {
    expression += val;
    exprEl.textContent = formatDisplay(expression);
  }
});
