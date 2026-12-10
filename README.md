# Calculator
Ex.No:06 JavaScript Calculator
## Name:SIVA K
## Ref.no:26010356
## Date:11-11-2026
AIM
To design and develop a simple calculator using HTML, CSS, and JavaScript to perform basic arithmetic operations such as addition, subtraction, multiplication, and division.

ALGORITHM
Create an HTML page to design the calculator interface.
Create a display field to show the numbers and calculation results.
Create buttons for digits from 0 to 9 and arithmetic operators.
Use CSS to arrange and style the calculator buttons and display.
Write JavaScript functions to handle button clicks.
Store the entered numbers and operators in the calculator display.
Use JavaScript to evaluate the arithmetic expression.
Display the calculated result on the calculator screen.
Provide a clear button to reset the calculator.
Test the calculator with different arithmetic operations.
**PROGRAM**
<!DOCTYPE html>
<html>
<head>
    <title>Calculator</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

<div class="calculator">
    <h2>Calculator</h2>

    <input type="text" id="display" readonly>

    <div class="buttons">
        <button onclick="append('7')">7</button>
        <button onclick="append('8')">8</button>
        <button onclick="append('9')">9</button>
        <button onclick="operator('/')">/</button>

        <button onclick="append('4')">4</button>
        <button onclick="append('5')">5</button>
        <button onclick="append('6')">6</button>
        <button onclick="operator('*')">*</button>

        <button onclick="append('1')">1</button>
        <button onclick="append('2')">2</button>
        <button onclick="append('3')">3</button>
        <button onclick="operator('-')">-</button>

        <button onclick="clearDisplay()">C</button>
        <button onclick="append('0')">0</button>
        <button onclick="calculate()">=</button>
        <button onclick="operator('+')">+</button>
    </div>
</div>

<script src="script.js"></script>

</body>
</html>
let display = document.getElementById("display");
let first = 0;
let op = "";

function append(value) {
    display.value += value;
}

function operator(value) {
    first = Number(display.value);
    op = value;
    display.value = "";
}

function calculate() {
    let second = Number(display.value);
    let result;

    if (op == "+")
        result = first + second;
    else if (op == "-")
        result = first - second;
    else if (op == "*")
        result = first * second;
    else if (op == "/")
        result = second == 0 ? "Error" : first / second;
    else
        return;

    display.value = result;
    op = "";
}

function clearDisplay() {
    display.value = "";
    first = 0;
    op = "";
}
body {
    font-family: Arial, sans-serif;
    background-color: lightgray;
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100vh;
    margin: 0;
}

.calculator {
    background-color: #222;
    padding: 20px;
    border-radius: 10px;
    width: 280px;
    color: white;
    text-align: center;
}

#display {
    width: 100%;
    box-sizing: border-box;
    height: 50px;
    font-size: 24px;
    text-align: right;
    margin-bottom: 15px;
}

.buttons {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 10px;
}

button {
    padding: 15px;
    font-size: 20px;
    border: none;
    border-radius: 5px;
    cursor: pointer;
}

button:hover {
    background-color: orange;
}

**OUTPUT**
<img width="1409" height="635" alt="image" src="https://github.com/user-attachments/assets/20fdd049-2a5b-4d5a-ada4-fc025fb1f1e8" />

RESULT
Thus, a JavaScript-based calculator was successfully designed and developed to perform basic arithmetic operations using HTML, CSS, and JavaScript.

RESULT
Thus, a JavaScript-based calculator was successfully designed and developed to perform basic arithmetic operations using HTML, CSS, and JavaScript.
