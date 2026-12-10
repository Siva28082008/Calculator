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