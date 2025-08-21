const toggleBtn = document.getElementById("theme-toggle");
const body = document.body;
const flipInner = document.getElementById("flipInner");

let isFlipped = false;

// Dark/Light Mode Toggle
toggleBtn.addEventListener("click", () => {
  body.classList.toggle("dark-mode");
  toggleBtn.textContent = body.classList.contains("dark-mode")
    ? "☀️ Light Mode"
    : "🌙 Dark Mode";
});

// Flip Card on Click
flipInner.addEventListener("click", () => {
  if (!isFlipped) {
    flipInner.classList.add("left-flip");
    flipInner.classList.remove("right-flip");
  } else {
    flipInner.classList.add("right-flip");
    flipInner.classList.remove("left-flip");
  }
  isFlipped = !isFlipped;
});
