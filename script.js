const writingArea = document.querySelector("#writing-area");
const openLetter = document.querySelector("#open-letter");

openLetter.addEventListener("click", () => {
  writingArea.classList.add("is-open");
  openLetter.setAttribute("aria-expanded", "true");
});

const statusMode = new URLSearchParams(window.location.search).has("status");
if (statusMode) {
  document.body.classList.add("status-mode");
}

document.querySelector("#print-letter").addEventListener("click", () => {
  window.print();
});
