let textInput = document.getElementById("text-input");
let wordCount = document.getElementById("word-count");
let charCount = document.getElementById("char-count");
let lineCount = document.getElementById("line-count");

function updateStats() {
  let text = textInput.value;
  let words = text.trim() === "" ? 0 : text.trim().split(/\s+/).length;
  let chars = text.length;
  let lines = text === "" ? 0 : text.split("\n").length;

  wordCount.textContent = words;
  charCount.textContent = chars;
  lineCount.textContent = lines;
}

function clearText() {
  textInput.value = "";
  updateStats();
  textInput.focus();
}

function generateText() {
  const randomText =
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.";
  textInput.value += randomText;
  updateStats();
}

function zoomInText() {
  let currentSize = parseFloat(getComputedStyle(textInput).fontSize);
  textInput.style.fontSize = currentSize + 2 + "px";
}

function zoomOutText() {
  let currentSize = parseFloat(getComputedStyle(textInput).fontSize);
  textInput.style.fontSize = currentSize - 2 + "px";
}

textInput.addEventListener("input", updateStats);
updateStats();
