
// Addition
function add() {
    let a = Number(prompt("Enter first number"));
    let b = Number(prompt("Enter second number"));

    if (isNaN(a) || isNaN(b)) {
        alert("Invalid input!");
    }
    else {
        document.getElementById("display").value = a + b;
    }
}

// Subtraction
function subtract() {
    let a = Number(prompt("Enter first number"));
    let b = Number(prompt("Enter second number"));

    if (isNaN(a) || isNaN(b)) {
        alert("Invalid input!");
    }
    else {
        document.getElementById("display").value = a - b;
    }
}

// Multiplication
function multiply() {
    let a = Number(prompt("Enter first number"));
    let b = Number(prompt("Enter second number"));

    if (isNaN(a) || isNaN(b)) {
        alert("Invalid input!");
    }
    else {
        document.getElementById("display").value = a * b;
    }
}

// Division
function divide() {
    let a = Number(prompt("Enter first number"));
    let b = Number(prompt("Enter second number"));

    if (isNaN(a) || isNaN(b) || b === 0) {
        alert("Invalid input! Cannot divide by zero.");
    }
    else {
        document.getElementById("display").value = a / b;
    }
}

// Square
function square() {
    let a = Number(prompt("Enter a number"));

    if (isNaN(a)) {
        alert("Invalid input!");
    }
    else {
        document.getElementById("display").value = a * a;
    }
}

// Clear
function clearScreen() {
    document.getElementById("display").value = "";
}
