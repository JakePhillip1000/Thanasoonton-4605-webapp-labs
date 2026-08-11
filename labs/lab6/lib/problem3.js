// PART 1
const isValidNumber = (input) => {
    if (Number.isNaN(input) || input === null) {
        console.log("IsValidNumber input -> " + input);
        return false;
    }

    if (input === "string" && input.toString().trim() === ""){
        return false;
    }

    return true;
};

const parseValidNumber = (input) => {
    if (isValidNumber(input)){
        console.log(input);
        console.log("parseValidNumber input -> " + input);
        return input;
    }
    else {
        console.log("parseValidNumber input -> " + input);
        return null;
    }
}

const add = function (a, b){
    return a + b;
}

const subtract = function (a,b){
    return a - b;
}

const multiply = function (a, b){
    return a * b;
}

const divide = function (a, b){
    if (b === 0){
        return null;
    }
    return a / b;
}

const getOperationFunction = function (op){
    if (op === "+") {
        return add;
    }
    else if (op === "-") {
        return subtract;
    }
    else if (op === "*") {
        return multiply;
    }
    else if (op === "/"){
        return divide;
    }
    else {
        return null;
    }
    
    //console.log(op);
}

// PART 2
const readNumbers = function () { 
    let numArr, numInput;
    numArr = new Array();

    while (true) {
        let input = prompt("Enter a number (leave empty to finish):");

        if (input === null || input.trim() === "") {
            break;
        }

        numInput = Number(input);

        if (!isValidNumber(numInput)) {
            alert("Invalid number format");
            continue;
        }

        let num = parseValidNumber(numInput);
        numArr.push(num);

        alert("Current numbers: " + numArr.join(", "));
    }

    console.log(numArr);
    return numArr;
};

const performCalculationOnNumbers = function (numbers, operationCallback){
    let result = numbers[0];
    for (let i = 1; i < numbers.length; i++) {
        result = operationCallback(result, numbers[i]);
        if (result === null) {
            return null;
        }
    }

    //console.log(result);
    return result;
}

const runTwoNumberCalculator = function () {
    let operator, operFunc, firstNum, secondNum, resultTwoNum;
    while (true) {
        operator = prompt("Enter operation (+ - * /):");
        operFunc = getOperationFunction(operator);
        if (operFunc !== null) {
            break;
        }
        alert("Invalid operation. Enter one of + - * /");
    }


    while (true) {
        firstNum = Number(prompt("Enter the first number: "));

        if (isValidNumber(firstNum)) {
            firstNum = parseValidNumber(firstNum);
            break;
        } 
        else {
            alert("Invalid number format");
        }
    }

    while (true) {
        secondNum = Number(prompt("Enter the second number: "));

        if (isValidNumber(secondNum)) {
            secondNum = parseValidNumber(secondNum);
            break;
        }
        else {
            alert("Invalid number format");
        }
    }

    resultTwoNum = operFunc(firstNum, secondNum);
    if (resultTwoNum === null){
        console.log("Cannot divide by zero");
        alert("Cannot divide by zero");
        return;
    }

    alert(firstNum + " " + operator + " " + secondNum + " = " + resultTwoNum);
}

const runMultipleNumberCalculator = function () {
    let operator, operFunc, num, expression, result;

    while (true) {
        operator = prompt("Enter operator (+,-,*,/):");
        operFunc = getOperationFunction(operator);

        if (operFunc !== null) {
            console.log(operFunc);
            break;
        }
        alert("Invalid operation. Enter one of + - * /");
    }

    num = readNumbers();

    if (num.length === 0) {
        console.log("No number entered");
        alert("No number entered");
        return;
    }

    result = performCalculationOnNumbers(num, operFunc);

    if (result === null) {
        alert("Cannot divide by zero");
        return;
    }

    expression = "";

    for (let i = 0; i < num.length; i++) {
        if (i > 0) {
            expression += " " + operator + " ";
        }
        expression += num[i];
    }

    alert(expression + " = " + result);
};


let calculatorType
calculatorType = Number(prompt("Enter calculator type (0 or 1):"));
calculatorType === 0 ? runTwoNumberCalculator() : calculatorType === 1 ? runMultipleNumberCalculator() : alert("No calculator selected"); 

