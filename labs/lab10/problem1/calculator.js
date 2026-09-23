import inquirer from "inquirer"

const add = (n1, n2) => {
    return parseFloat(n1) + parseFloat(n2);
}

const subtract = (n1, n2) => {
    return parseFloat(n1) - parseFloat(n2);
}

const args = process.argv.slice(2);
let n1 = args[0];
let n2 = args[1];

if (n1 === undefined || n2 === undefined || isNaN(n1) || isNaN(n2)) {
    console.log("Please enter two numbers");
}
else {
    const {oper} = await inquirer.prompt([{type: "input", name: "oper", message: "add | subtract"}]);
    if (oper === "add") {
        console.log(`${n1} + ${n2} = ${add(n1, n2)}`);
    }
    else if (oper === "subtract") {
        console.log(`${n1} - ${n2} = ${subtract(n1, n2)}`)
    }
    else {
        console.log("Unknown operator");
    }
    
}
