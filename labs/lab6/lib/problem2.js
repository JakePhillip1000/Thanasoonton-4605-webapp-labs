let readInput = () => {
    let PositiveInput;
    let numArr = new Array();
    
    while (true) {
        PositiveInput = Number(prompt("Enter an integer (a negative integer to quit): "));
        if (PositiveInput > 0 && Number.isInteger(PositiveInput)){
            numArr.push(PositiveInput);
        }
        
        if (Number.isInteger(PositiveInput) && PositiveInput < 0){
            break;
        }
    }

    console.log(numArr);
    return numArr;
}

let displayStats = (list) => {
    let min, max, avg, totalSum, length, displayValid, displayInvalid, resultDisp;
    
    length = list.length
    totalSum = 0;
    for (let i=0; i<length; i++){
        totalSum += list[i];
    }

    console.log(totalSum);

    min = list.length === 0 ? 0 : list[0] === undefined ? 0 : Math.min(...list); 
    max = list.length === 0 ? 0 : list[0] === undefined ? 0 : Math.max(...list);
    avg = list.length === 0 ? 0 : list[0] === undefined ? 0 : (totalSum / length).toFixed(2);
    // console.log(min + " " + max + " " + avg);

    displayValid = "For the list " + list.join(", ") + " the average is " + avg + ", the minimum is " + min + ", and the maximum is " + max;
    displayInvalid = "For the list that is empty the average is " + avg + ", the minimum is " + min + ", and the maximum is " + max;

    resultDisp = list.length === 0 ? displayInvalid : displayValid;
    console.log(resultDisp);
    alert(resultDisp);
}

let numbers;
numbers = readInput();
displayStats(numbers);

