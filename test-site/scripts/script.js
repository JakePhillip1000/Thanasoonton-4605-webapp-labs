console.log("Running this file");

const title = document.querySelector("header h1");
const originalText = title.textContent;
const colors = ["#FF5733", "green", "#3357FF", "orange", "#FF33F3"];
const bgDIV = ["blue", "red", "pink", "gray", "brown"];

const cloneImg = document.getElementById("clone-img-card");
const temp = document.getElementById("img-temp");

title.addEventListener("mouseenter", function () {
    //alert("Welcome to KKU");
    this.textContent = "Welcome to KKU";
    this.style.color = "#3800F0";
    setTimeout(() => {
        this.textContent = originalText;
        this.style.color = "";
    }, 500);
});

for (let i = 0; i < 5; i++) {
    const clone = temp.content.cloneNode(true);
    const outDiv = clone.querySelector(".outdiv");
    let clickCount = 0;
    let colorId = 0;

    outDiv.addEventListener("click", function () {
        clickCount += 1;

        if (clickCount % 2 === 0) {
            colorId = (colorId + 1) % colors.length;
            this.style.color = colors[colorId];
        }

    });

    cloneImg.appendChild(clone);
}