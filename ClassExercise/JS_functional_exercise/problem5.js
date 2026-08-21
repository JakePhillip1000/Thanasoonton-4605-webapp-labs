const filterShortStrings = (strArr) => {
    const cloneStrArr = [...strArr];
    const newArr = cloneStrArr.filter(str => str.length > 3);
    return newArr;
}

console.log(filterShortStrings(["hi", "hello", "hey", "world"]))
console.log(filterShortStrings(["a", "ab", "abc", "abcd"]));
