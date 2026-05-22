const result = document.getElementById("result");
const log = document.getElementById("log");
const buttons = document.querySelectorAll("button");

const clickSound = document.getElementById("clickSound");
const equalSound = document.getElementById("equalSound");

let input = "";

/* 🔊 SAFE SOUND */
function safePlay(audio) {
  if (!audio) return;
  audio.currentTime = 0;
  audio.play().catch(() => {});
}

function playClick() {
  safePlay(clickSound);
}

function playEqual() {
  safePlay(equalSound);
}

/* ❌ Prevent invalid input */
function isOperator(char) {
  return ["+", "-", "*", "/"].includes(char);
}

/* 🔘 BUTTON EVENTS */
buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    const value = btn.innerText.trim();

    playClick();

    if (value === "C") {
      input = "";
      updateDisplay();
      log.innerText = "";
      return;
    }

    if (value === "=") {
      calculate();
      return;
    }

    handleInput(value);
  });
});

/* 🔧 INPUT HANDLER */
function handleInput(value) {

  // Prevent double operators
  if (isOperator(value) && isOperator(input.slice(-1))) {
    return;
  }

  // Prevent multiple dots
  if (value === "." && input.split(/[\+\-\*\/]/).pop().includes(".")) {
    return;
  }

  input += value;
  updateDisplay();
}

/* 🧮 CALCULATION */
function calculate() {
  try {
    log.innerText = input || "0";
    input = Function('"use strict";return (' + (input || "0") + ')')().toString();
    updateDisplay();
    playEqual();
  } catch {
    result.innerText = "Error";
    input = "";
  }
}

/* 🖥 DISPLAY UPDATE */
function updateDisplay() {
  result.innerText = input || "0";
}

/* ⌨️ KEYBOARD */
document.addEventListener("keydown", (e) => {
  const key = e.key;

  if (!isNaN(key) || "+-*/().".includes(key)) {
    handleInput(key);
    playClick();
  }
  else if (key === "Enter") {
    calculate();
  }
  else if (key === "Backspace") {
    input = input.slice(0, -1);
    updateDisplay();
  }
  else if (key === "Escape") {
    input = "";
    updateDisplay();
    log.innerText = "";
  }
});