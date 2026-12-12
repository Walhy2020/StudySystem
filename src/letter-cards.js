import { ALPHABET_ITEMS } from "../data/alphabet.js?v=1.0";

const colors = [
  "#c23252", "#a74412", "#9b6200", "#517514", "#167a46", "#007770", "#1972a1",
  "#315bc0", "#5746b1", "#87469d", "#a83874", "#b73335", "#b25712",
  "#816c00", "#38743b", "#007e5d", "#006c89", "#3450a4", "#6d43a6",
  "#9d3b60", "#aa3e54", "#93502b", "#6c7322", "#287759", "#246ca4", "#783fa0",
];
const upper = document.getElementById("upperLetter");
const lower = document.getElementById("lowerLetter");
const position = document.getElementById("letterPosition");
let index = 0;

function turn(direction) {
  index = (index + direction + ALPHABET_ITEMS.length) % ALPHABET_ITEMS.length;
  const item = ALPHABET_ITEMS[index];
  upper.textContent = item.upper;
  lower.textContent = item.lower;
  position.textContent = `${index + 1} / ${ALPHABET_ITEMS.length}`;
  document.documentElement.style.setProperty("--letter-color", colors[index]);
}

document.getElementById("previousLetter").addEventListener("click", () => turn(-1));
document.getElementById("nextLetter").addEventListener("click", () => turn(1));
window.addEventListener("studysystem:letter-turn", event => turn(event.detail));
document.addEventListener("keydown", event => {
  if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
  const direction = event.key === "ArrowLeft" ? -1 : event.key === "ArrowRight" ? 1 : 0;
  if (!direction) return;
  event.preventDefault();
  if (!event.repeat) turn(direction);
});
