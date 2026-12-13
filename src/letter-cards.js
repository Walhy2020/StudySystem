import { ALPHABET_ITEMS } from "../data/alphabet.js?v=1.0";

const colors = [
  "#9d5064", "#9a6846", "#81733d", "#66764c", "#4b7864", "#3e7774", "#487495",
  "#536da0", "#6d6497", "#80618a", "#915b7d", "#99596a", "#936349",
  "#777044", "#5c7655", "#4a7970", "#4d7186", "#5b6c97", "#716394",
  "#855d82", "#8c5d70", "#815f50", "#707044", "#57755b", "#4e7184", "#755e8d",
];
const pairs = [...document.querySelectorAll(".letter-pair")];
const toggleSlide = document.getElementById("toggleSlide");
const slideInput = document.getElementById("slideSeconds");
const pageCount = ALPHABET_ITEMS.length / pairs.length;
const slideStorageKey = "mario-letter-card-slide-seconds-v1";
let page = 0;
let slideTimer = null;
let slideSeconds = slideInput.valueAsNumber;

function validSlideSeconds(value) {
  return Number.isInteger(value) && value >= Number(slideInput.min) && value <= Number(slideInput.max);
}

try {
  const saved = Number(localStorage.getItem(slideStorageKey));
  if (validSlideSeconds(saved)) slideSeconds = saved;
} catch {}
slideInput.value = String(slideSeconds);

for (let index = colors.length - 1; index > 0; index--) {
  const pick = Math.floor(Math.random() * (index + 1));
  [colors[index], colors[pick]] = [colors[pick], colors[index]];
}

function render() {
  pairs.forEach((pair, offset) => {
    const index = page * pairs.length + offset;
    const { upper, lower } = ALPHABET_ITEMS[index];
    pair.children[0].textContent = upper;
    pair.children[1].textContent = lower;
    pair.style.setProperty("--letter-color", colors[index]);
  });
}

function turn(direction) {
  page = (page + direction + pageCount) % pageCount;
  render();
}

function setSlideMode(active) {
  clearInterval(slideTimer);
  slideTimer = active ? setInterval(() => turn(1), slideSeconds * 1000) : null;
  toggleSlide.setAttribute("aria-pressed", String(active));
  toggleSlide.textContent = active ? "停止幻灯片" : "幻灯片模式";
}

toggleSlide.addEventListener("click", () => {
  setSlideMode(slideTimer === null);
});

slideInput.addEventListener("change", () => {
  const next = slideInput.valueAsNumber;
  if (validSlideSeconds(next) && next !== slideSeconds) {
    slideSeconds = next;
    try { localStorage.setItem(slideStorageKey, String(slideSeconds)); } catch {}
    if (slideTimer !== null) setSlideMode(true);
  }
  slideInput.value = String(slideSeconds);
});

function manualTurn(direction) {
  turn(direction);
  if (slideTimer !== null) setSlideMode(true);
}

window.addEventListener("studysystem:letter-turn", event => manualTurn(event.detail));
window.addEventListener("pagehide", () => setSlideMode(false));
window.addEventListener("studysystem:fullscreen-navigation", () => setSlideMode(false));
document.addEventListener("keydown", event => {
  if (event.target === slideInput) return;
  if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
  const direction = event.key === "ArrowLeft" ? -1 : event.key === "ArrowRight" ? 1 : 0;
  if (!direction) return;
  event.preventDefault();
  if (!event.repeat) manualTurn(direction);
});

render();
