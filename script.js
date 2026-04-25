//script.js

const inputField = document.getElementById("inputField");
const resetButton = document.getElementById("resetButton");
const copyButton = document.getElementById("copyButton");

// Event Listeners
inputField.addEventListener("input", updateCounts);

copyButton.addEventListener("click", async (e) => {
  const statusMessage = document.getElementById("copyStatus");

  try {
    await navigator.clipboard.writeText(inputField.value);
    statusMessage.textContent = "✅ Copied!";
    setTimeout(() => {
      statusMessage.textContent = "";
    }, 2000);
  } catch (err) {
    console.error("Failed to copy text: ", err);
    statusMessage.textContent = "❌ Failed to copy";
    setTimeout(() => {
      statusMessage.textContent = "";
    }, 2000);
  }
});

resetButton.addEventListener("click", () => {
  inputField.value = "";
  updateCounts();
});

// Functions
function updateCounts() {
  const inputValue = inputField.value;

  //Word Count
  let words = 0;
  const trimmedText = inputValue.trim();
  if (trimmedText === "") {
    words = 0;
  } else {
    words = trimmedText.split(/\s+/).length;
  }

  //Line Count
  let lines = 0;
  if (inputValue === "") {
    lines = 0;
  } else {
    lines = inputValue.split(/\n+/).length;
  }

  //Character Count
  const characters = inputValue.length;

  const wordCountElement = document.getElementById("wordCount");
  const lineCountElement = document.getElementById("lineCount");
  const charCountElement = document.getElementById("characterCount");

  wordCountElement.innerHTML = `Word Count: ${words}`;
  lineCountElement.innerHTML = `Line Count: ${lines}`;
  charCountElement.innerHTML = `Character Count: ${characters}`;
}
