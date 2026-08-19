// problem1.js — implement handleMenuClick, then register it ONCE.
const menu = document.querySelector("#menu");
const selection = document.querySelector("#selection");
const count = document.querySelector("#count");
 
let picks = 0; // module-level counter
 
function handleMenuClick(e) {
    if (!e.target.matches("li")){
        return;
    }
    if (e.target.style.backgroundColor === "yellow") {
        e.target.style.backgroundColor = "";
        picks -= 1;

        if (picks === 0){
            selection.textContent = "No drink selected yet."
        }
    } 
    else {
        e.target.style.backgroundColor = "yellow";
        selection.textContent = "You picked " + e.target.textContent;
        picks += 1;
    }
    
    count.textContent = "Total picks: " + picks;
}
 
menu.addEventListener("click", handleMenuClick);
