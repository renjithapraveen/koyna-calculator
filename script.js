
    function clearScreen() {
        document.getElementById("resultDisplay").value = "";
        }

    function setScreenValue(value) {
        document.getElementById("resultDisplay").value += value;
        }

    function calculateResult() {
            const resultElement = document.getElementById("resultDisplay");
    const expression = resultElement.value.trim();

    if (expression === "") {
        resultElement.value = "Enter an expression";
    return;
            }

    try {
        resultElement.value = eval(expression);
            } catch (e) {
        resultElement.value = "Invalid Expression";
            }
        }

    function backspace() {
            const resultElement = document.getElementById("resultDisplay");
    resultElement.value = resultElement.value.slice(0, -1);
        }

    function applyPercentage() {
            const resultElement = document.getElementById("resultDisplay");
    const expression = resultElement.value.trim();

    if (expression === "") {
                return;
            }

    try {
        let value = eval(expression);
    resultElement.value = value / 100;
            } catch (e) {
        resultElement.value = "Invalid Expression";
            }
        }
