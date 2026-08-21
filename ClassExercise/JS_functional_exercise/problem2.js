const getMiddleElements = (arr) => {
    let arrLength = arr.length;
    let middleVal = Math.floor(arrLength / 2);
    let sliceArr;
   
    if (arrLength % 2 !== 0){
        sliceArr = arr.slice(middleVal, middleVal + 1);
        return sliceArr;
    }
    else {
        sliceArr = arr.slice(middleVal - 1, middleVal + 1);
        return sliceArr;
    }
}

let array1 = new Array(1,2,3,4,5);
let array2 = new Array(1,2,3,4);

console.log(`Array1: ${array1} \nArray2: ${array2}`);
console.log(getMiddleElements(array1));
console.log(getMiddleElements(array2));
