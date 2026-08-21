const product = (numArr) => {
    let productValue = numArr.reduce((acc, currVal) => acc * currVal, 1);
    return productValue;
}

console.log(product([2,3,4,5]));
console.log(product([4,5,6,7]));
