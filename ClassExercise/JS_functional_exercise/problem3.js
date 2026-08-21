let userCount = 0;

function inrementUserCount() {
    userCount++;
    return userCount;
}

function incrementUserCount2(userCount){
    return userCount + 1;
}

console.log(inrementUserCount());
console.log(inrementUserCount());

userCount = 0;
userCount = incrementUserCount2(userCount);
console.log(userCount);
userCount = incrementUserCount2(userCount);
console.log(userCount);
