const roseImg = document.getElementById("rose-img");
const btnBar = document.getElementById("effect-buttons");

const EFFECTS = {
  gray: { filter: "grayscale(1)", transform: "none", opacity: "1" },
  xray: { filter: "grayscale(1) invert(1)", transform: "none", opacity: "1" },
  invert: { filter: "invert(1)", transform: "none", opacity: "1" },
  fliph: { filter: "none", transform: "scaleX(-1)", opacity: "1" },
  flipv: { filter: "none", transform: "scaleY(-1)", opacity: "1" },
  glow: { filter: "drop-shadow(0 0 14px #facc15)", transform: "none", opacity: "1" },
  shadow: { filter: "drop-shadow(6px 6px 6px rgba(0, 0, 0, 0.85))", transform: "none", opacity: "1" },
  boldshadow: { filter: "drop-shadow(10px 10px 2px #000000)", transform: "none", opacity: "1" },
  dropshadow: { filter: "drop-shadow(8px 8px 12px #0d6efd)", transform: "none", opacity: "1" },
  blur: { filter: "blur(3px)", transform: "none", opacity: "1" },
  wave: { filter: "url(#svg-wave)", transform: "none", opacity: "1" },
  mask: { filter: "contrast(1.6) brightness(0.85)", transform: "none", opacity: "0.75" },
  alpha: { filter: "none", transform: "none", opacity: "0.4" }
};

function applyEffect(key) {
  const fx = EFFECTS[key];
  if (!fx) return;
  roseImg.style.filter = fx.filter;
  roseImg.style.transform = fx.transform;
  roseImg.style.opacity = fx.opacity;
}

btnBar.addEventListener("click", (e) => {
  const btn = e.target.closest(".fx-btn");
  if (!btn) return;
  btnBar.querySelectorAll(".fx-btn").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  applyEffect(btn.dataset.fx);
});
