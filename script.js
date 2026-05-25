/* =========================
   DISPLAY VARIABLE
========================= */

const display = document.getElementById("display");

/* =========================
   STORE USER INPUT
========================= */

let currentInput = "";

/* =========================
   UPDATE DISPLAY
========================= */

function updateDisplay() {

    display.innerText = currentInput || "0";
}

/* =========================
   APPEND NUMBER
========================= */

function appendNumber(number) {

    currentInput += number;

    updateDisplay();
}

/* =========================
   APPEND OPERATOR
========================= */

function appendOperator(operator) {

    currentInput += operator;

    updateDisplay();
}

/* =========================
   CLEAR DISPLAY
========================= */

function clearDisplay() {

    currentInput = "";

    updateDisplay();
}

/* =========================
   DELETE LAST CHARACTER
========================= */

function deleteLast() {

    currentInput = currentInput.slice(0, -1);

    updateDisplay();
}

/* =========================
   CALCULATE RESULT
========================= */

function calculate() {

    try {

        let result = eval(currentInput);

        if (isNaN(result) || !isFinite(result)) {

            currentInput = "Error";
        }

        else {

            currentInput = result.toString();
        }

        updateDisplay();
    }

    catch {

        currentInput = "Error";

        updateDisplay();

        setTimeout(() => {

            currentInput = "";

            updateDisplay();

        }, 1000);
    }
}

/* =========================
   PERCENTAGE
========================= */

function percentage() {

    try {

        let result = eval(currentInput) / 100;

        currentInput = result.toString();

        updateDisplay();
    }

    catch {

        currentInput = "Error";

        updateDisplay();
    }
}

/* =========================
   SQUARE ROOT
========================= */

function squareRoot() {

    try {

        let result = Math.sqrt(eval(currentInput));

        currentInput = result.toString();

        updateDisplay();
    }

    catch {

        currentInput = "Error";

        updateDisplay();
    }
}

/* =========================
   POWER FUNCTION
========================= */

function power() {

    try {

        let result = Math.pow(eval(currentInput), 2);

        currentInput = result.toString();

        updateDisplay();
    }

    catch {

        currentInput = "Error";

        updateDisplay();
    }
}

/* =========================
   TOGGLE SIGN
========================= */

function toggleSign() {

    try {

        currentInput = (eval(currentInput) * -1).toString();

        updateDisplay();
    }

    catch {

        currentInput = "Error";

        updateDisplay();
    }
}

/* =========================
   THEME SWITCHER
========================= */

function changeTheme() {

    const selectedTheme =
        document.getElementById("themeSelector").value;

    document.body.classList.remove(
        "theme1",
        "theme2",
        "theme3"
    );

    document.body.classList.add(selectedTheme);
}

/* =========================
   LAYOUT SWITCHER
========================= */

function changeLayout() {

    const selectedLayout =
        document.getElementById("layoutSelector").value;

    document.body.classList.remove("mobile-layout");

    if (selectedLayout === "mobile") {

        document.body.classList.add("mobile-layout");
    }
}

/* =========================
   KEYBOARD SUPPORT
========================= */

document.addEventListener("keydown", function(event) {

    const key = event.key;

    if (!isNaN(key) || key === ".") {

        appendNumber(key);
    }

    else if (["+", "-", "*", "/"].includes(key)) {

        appendOperator(key);
    }

    else if (key === "Enter") {

        calculate();
    }

    else if (key === "Backspace") {

        deleteLast();
    }

    else if (key === "Escape") {

        clearDisplay();
    }
});