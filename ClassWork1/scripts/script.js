const title = document.querySelector(".title-text");
const divisorOut = document.querySelector(".outdiv")
const colors = ["#FF5733", "green", "#3357FF", "orange", "#FF33F3"];

const bgDIV = ["blue", "red", "pink", "gray", "brown"];


let clickCount = 0;
let colorid = 0;

title.addEventListener("click", function(){
    alert("Welcome to KKU")
});

if (divisorOut) {
    divisorOut.addEventListener("click", function(){
        clickCount += 1;
        if (clickCount % 2 == 0){
            colorid = (colorid + 1) % colors.length;
            this.style.color = colors[colorid];
        }
    });
}


setInterval(function() {
    
});