document.title = "KKU Engineering"

let sectionEle = document.querySelectorAll("section");
let paraHTMLele = document.querySelector("p");
let image = document.querySelector("img");
let imageLink = document.createElement("a");

paraHTMLele.remove(); 

const ClickImage = () => {
    window.location.href = "https://www.en.kku.ac.th";
}

image.src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTR4x1ziqwq1fTqkQjKf4oZHv4T_s2q21Rn47peCo5guKL4jH0rubii8Wh3&s=10";
image.alt = "Engineering KKU image";
imageLink.href = "https://www.kku.ac.th";

image.addEventListener("click", ClickImage);

const ParaMessage = document.createElement("p");
ParaMessage.textContent = "We hope you enjoy learning";
ParaMessage.classList.add("enjoy-learning");
sectionEle[0].appendChild(ParaMessage);

// These are image and text style (here I will style it in JS)
/*
sectionEle[0].style.display = "block";
sectionEle[0].style.margin = "auto";
sectionEle[0].style.textAlign = "center"

ParaMessage.style.backgroundColor = "black";
ParaMessage.style.color = "white";
ParaMessage.style.fontFamily = "Arial";
ParaMessage.style.fontSize = "40px";
ParaMessage.style.padding = "15px";

*/

