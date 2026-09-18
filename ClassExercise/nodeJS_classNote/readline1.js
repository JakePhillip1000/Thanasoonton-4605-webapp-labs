import readline from "readline";

const yourname = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

yourname.question("What is your name? ", (name) => {
    console.log(`Hi ${name}`);
    yourname.close();
});