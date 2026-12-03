
const display = document.querySelector("#display");
const keys = document.querySelector(".calculator__keys");

let firstNumber = null;
let operator = null;
let waitingForSecondNumber = false;

function calculate(first, second, operation) {
  if (operation === "+") return first + second;
  if (operation === "-") return first - second;
  if (operation === "*") return first * second;
  if (operation === "/") return second === 0 ? "Error" : first / second;
  return second;
}

function resetCalculator() {
  firstNumber = null;
  operator = null;
  waitingForSecondNumber = false;
  display.value = "0";
}

keys.addEventListener("click", (event) => {
  const key = event.target.closest("button");
  if (!key) return;

  const value = key.dataset.value;

  if (key.classList.contains("number")) {
    if (waitingForSecondNumber) {
      display.value = value;
      waitingForSecondNumber = false;
    } else {
      display.value = display.value === "0" ? value : display.value + value;
    }
  }

  if (key.classList.contains("decimal")) {
    if (waitingForSecondNumber) {
      display.value = "0.";
      waitingForSecondNumber = false;
    } else if (!display.value.includes(".")) {
      display.value += ".";
    }
  }

  if (key.classList.contains("operator")) {
    const inputValue = Number(display.value);

    if (operator && waitingForSecondNumber) {
      operator = value;
      return;
    }

    if (firstNumber === null) {
      firstNumber = inputValue;
    } else if (operator) {
      const result = calculate(firstNumber, inputValue, operator);
      display.value = String(result);
      if (result === "Error") {
        resetCalculator();
        display.value = "Error";
        return;
      }
      firstNumber = result;
    }

    operator = value;
    waitingForSecondNumber = true;
  }

  if (key.classList.contains("equals")) {
    if (operator === null || firstNumber === null) return;

    const result = calculate(firstNumber, Number(display.value), operator);
    display.value = String(result);
    firstNumber = null;
    operator = null;
    waitingForSecondNumber = false;
  }

  if (key.classList.contains("clear")) {
    resetCalculator();
  }
});
