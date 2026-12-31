// Helper function to get the calculator display element
function getDisplay() {
    return document.getElementById("display");
}

// Append a digit (0-9) to the display
function appendNumber(digit) {
    let display = getDisplay();
    display.value += digit;
}

// Append a decimal point (.) to the current number
function appendDecimal() {
    let display = getDisplay();
    let current = display.value;

    // Split by spaces to inspect the number currently being typed
    let parts = current.split(" ");
    let lastPart = parts[parts.length - 1];

    if (lastPart.includes(".")) {
        alert("Invalid input! A number cannot have multiple decimal points.");
        return;
    }

    if (lastPart === "") {
        display.value += "0.";
    } else {
        display.value += ".";
    }
}

// Append an operator (+, -, ×, ÷) or prompt for numbers if display is empty
function appendOperator(operator) {
    let display = getDisplay();
    let current = display.value.trim();

    // If display is empty, use prompt() to accept two numbers from the user
    if (current === "") {
        let firstInput = prompt("Enter the first number:");
        if (firstInput === null) return;

        let secondInput = prompt("Enter the second number:");
        if (secondInput === null) return;

        let num1 = Number(firstInput.trim());
        let num2 = Number(secondInput.trim());

        if (firstInput.trim() === "" || secondInput.trim() === "" || isNaN(num1) || isNaN(num2)) {
            alert("Invalid input! Please enter valid numbers.");
            return;
        }

        let result = performOperation(num1, num2, operator);
        if (result !== null) {
            display.value = result;
        }
        return;
    }

    // If the display already ends with an operator, replace it with the new one
    if (
        display.value.endsWith(" + ") ||
        display.value.endsWith(" - ") ||
        display.value.endsWith(" × ") ||
        display.value.endsWith(" ÷ ")
    ) {
        display.value = display.value.slice(0, -3) + " " + operator + " ";
        return;
    }

    // If a complete expression is already on the screen, calculate it first
    if (findOperatorIndex(current) !== -1) {
        let success = calculateResult();
        if (!success) return;
        current = display.value.trim();
    }

    display.value = current + " " + operator + " ";
}

// Clear the entire display (AC)
function clearDisplay() {
    getDisplay().value = "";
}

// Delete the last digit or operator from the display (DEL)
function backspace() {
    let display = getDisplay();
    let current = display.value;

    if (
        current.endsWith(" + ") ||
        current.endsWith(" - ") ||
        current.endsWith(" × ") ||
        current.endsWith(" ÷ ")
    ) {
        display.value = current.slice(0, -3);
    } else {
        display.value = current.slice(0, -1);
    }
}

// Calculate the square (x²) of the displayed number or prompt if empty
function squareNumber() {
    let display = getDisplay();
    let value = display.value.trim();

    if (value === "") {
        let userInput = prompt("Enter a number to find its square:");
        if (userInput === null) return;
        value = userInput.trim();
    }

    let num = Number(value);

    if (value === "" || isNaN(num)) {
        alert("Invalid input! Please enter a valid number.");
        return;
    }

    let result = num * num;
    display.value = formatResult(result);
}

// Calculate the result of the expression shown on the display (=)
function calculateResult() {
    let display = getDisplay();
    let expression = display.value.trim();

    if (expression === "") {
        alert("Invalid input! Please enter a number or calculation first.");
        return false;
    }

    let opIndex = findOperatorIndex(expression);

    // If there is no operator, validate that the display contains a valid number
    if (opIndex === -1) {
        let singleNum = Number(expression);
        if (isNaN(singleNum)) {
            alert("Invalid input! Please enter a valid number.");
            return false;
        }
        display.value = formatResult(singleNum);
        return true;
    }

    let operator = expression[opIndex];
    let firstPart = expression.slice(0, opIndex).trim();
    let secondPart = expression.slice(opIndex + 1).trim();

    // If second number is missing (e.g., "10 + "), prompt the user for it
    if (secondPart === "") {
        let secondInput = prompt("Enter the second number:");
        if (secondInput === null) return false;
        secondPart = secondInput.trim();
    }

    let num1 = Number(firstPart);
    let num2 = Number(secondPart);

    if (firstPart === "" || secondPart === "" || isNaN(num1) || isNaN(num2)) {
        alert("Invalid input! Please enter valid numbers.");
        return false;
    }

    let result = performOperation(num1, num2, operator);
    if (result === null) {
        return false;
    }

    display.value = result;
    return true;
}

// Find the index of the arithmetic operator in the expression (skipping a leading minus sign)
function findOperatorIndex(expression) {
    let operators = ["+", "-", "×", "÷", "*", "/"];
    for (let i = 1; i < expression.length; i++) {
        if (operators.includes(expression[i])) {
            return i;
        }
    }
    return -1;
}

// Perform the selected arithmetic operation with division-by-zero validation
function performOperation(num1, num2, operator) {
    let result;

    if (operator === "+") {
        result = num1 + num2;
    } else if (operator === "-") {
        result = num1 - num2;
    } else if (operator === "×" || operator === "*") {
        result = num1 * num2;
    } else if (operator === "÷" || operator === "/") {
        if (num2 === 0) {
            alert("Error: Cannot divide by zero!");
            return null;
        }
        result = num1 / num2;
    } else {
        alert("Invalid operator!");
        return null;
    }

    return formatResult(result);
}

// Clean up floating-point rounding issues (e.g., 0.1 + 0.2 = 0.3)
function formatResult(value) {
    return Number(value.toFixed(10));
}
