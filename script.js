
var buttons = document.querySelectorAll("button");
var displays = document.getElementById("display");

var firstNumber = "";
var operator = "";
var secondNumber = "";
var result = "";

buttons.forEach(function(button) {
    button.addEventListener("click", function() {

        if(button.textContent === "AC") {
            firstNumber = "";
            operator = "";
            secondNumber = "";
            result = "";
            displays.value = "0";

        } else if(button.textContent === "←") {
            var store = displays.value.slice(0, -1);
            displays.value = store || "0";

        } else if(button.textContent === ".") {
            if(!displays.value.includes(".")) {
                displays.value += ".";
            }

        } else if(button.textContent === "+" || button.textContent === "-" || button.textContent === "*" || button.textContent === "/") {
            if(operator !== "") {
                return;
            }

            firstNumber = Number(displays.value);
            operator = button.textContent;
            displays.value = "0";

        } else if(button.textContent === "=") {
            if(operator === "") {
                return;
            }

            secondNumber = Number(displays.value);

            if(operator === "+") {
                result = firstNumber + secondNumber;
            } else if(operator === "-") {
                result = firstNumber - secondNumber;
            } else if(operator === "*") {
                result = firstNumber * secondNumber;
            } else if(operator === "/") {
                if(secondNumber === 0) {
                    displays.value = "Error";
                    operator = "";
                    return;
                }
                result = firstNumber / secondNumber;
            }

            displays.value = result;
            firstNumber = result;
            operator = "";

        } else if(displays.value === "0") {
            displays.value = button.textContent;

        } else {
            displays.value += button.textContent;
        }
    });
});
