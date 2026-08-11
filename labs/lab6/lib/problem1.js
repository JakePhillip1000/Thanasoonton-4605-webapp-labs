let validateInput = (input) => {
    if (!isNaN(input) && input > 0 && Number.isInteger(input)){
        return true;
    }
    else {
        console.log("The input is invalid");
    }
}

let findPrimes = (limit) => {
    let isPrime;
    let primeValues = new Array(); // or I can just use [] ?
    
    if (limit === 1){ // SINCE 1 is not a PRIME NUMBER!!!
        primeValues.push("1 is not prime number");
    }

    primeOutLoop: for (let i=2; i<=limit; i++){
        isPrime = true; // maybe this is not necessary when use label?
        primeInLoop: for (let j=2; j<i; j++){
            if (i%j === 0){
                continue primeOutLoop;
            }
            if (i%j === 0) { // maybe this condition is not necessary if use label?
                isPrime = false;
                break;
            }
        }
        primeValues.push(i);
        //console.log(primeValues);
    }
    return primeValues;
}

let displayPrimes = (primes, limit) => {
    let displayable = "For n = " + limit +  " prime numbers are "; // + primes.join(",");
    for (const p of primes){
        displayable += p // + ", " 
        
        if (p !== primes[primes.length-1]){ 
            displayable += ", ";
        }
    }

    alert(displayable);
}

let inputInt, primes, displaying;

while (true){
    inputInt = Number(prompt("Enter a positive integer"));
    if (inputInt !== null && validateInput(inputInt)){
        primeNumbers = findPrimes(inputInt);
        //console.log(primeNumbers);
        displayPrimes(primeNumbers, inputInt);
        break;
    }
}
