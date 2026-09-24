const args = process.argv.slice(2);
for (const arg of args) {
    console.log(arg);
}

process.argv.forEach((val, index) => {
    console.log(`${index}: ${val}`);    
});
