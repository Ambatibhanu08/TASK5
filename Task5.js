function reverseDigits(n) {
    let num = parseInt(n);

    if (isNaN(num)) return null;

    const sign = Math.sign(num);
    num = Math.abs(num);

    let reversed = 0;
    while (num > 0) {
        reversed = reversed * 10 + (num % 10);
        num = Math.floor(num / 10);
    }

    return sign * reversed;
}

function reverseAndDisplay() {
    const inputField = document.getElementById("numberInput");
    const errorBox = document.getElementById("error");
    const resultBox = document.getElementById("result");

    errorBox.textContent = "";
    resultBox.textContent = "";

    let value = inputField.value.trim();

    if (value === "") {
        errorBox.textContent = "Error: Input cannot be empty.";
        return;
    }

    if (isNaN(value)) {
        errorBox.textContent = "Error: Please enter a valid number.";
        return;
    }

    const reversed = reverseDigits(value);

    if (reversed === null) {
        errorBox.textContent = "Error: Invalid input.";
        return;
    }

    resultBox.textContent = "Reversed: " + reversed;
}