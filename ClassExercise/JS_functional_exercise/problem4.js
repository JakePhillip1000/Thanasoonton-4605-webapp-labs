const mapConverter = function(mapval){
    return mapval.toUpperCase();
}

const upperCaseWords = function(strArr){
    let cloneArr = [...strArr];
    return cloneArr.map(mapConverter);

    // this one is for simplify method
    //return strArr.map((strArr) => strArr.toUpperCase());
}

console.log(upperCaseWords(["hello", "world", "javascript"]));
console.log(upperCaseWords(["a", "b", "c"]));
