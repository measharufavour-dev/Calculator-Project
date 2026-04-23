// Get the display element
const display = document.getElementById("display");

// 1. Append numbers or operators to the display
function appendToDisplay(input) {
  // Prevent starting with an operator (except minus)
  if (display.value === "" && ["*", "/", "+"].includes(input)) return;

  display.value += input;
}

// 2. Clear the entire display
function clearDisplay() {
  display.value = "";
}

// 3. Delete the last character (DEL button)
function deleteLast() {
  display.value = display.value.slice(0, -1);
}

// 4. Calculate the result
function calculate() {
  try {
    // eval() takes the string (e.g., "5+5") and does the math
    const result = eval(display.value);

    // Handle errors like dividing by zero
    if (result === Infinity || isNaN(result)) {
      display.value = "Error";
    } else {
      display.value = result;
    }
  } catch (error) {
    display.value = "Error";
  }
}
