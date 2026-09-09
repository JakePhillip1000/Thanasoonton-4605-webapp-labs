const catPic = document.querySelector("#cat-pic");
const mustachePic = document.querySelector("#mustache-pic");

const CatClickMustache = (event) => {
    let xPos, yPos, xOffset, yOffset;
    xPos = event.clientX;
    yPos = event.clientY;
    console.log(xPos, yPos);

    xOffset = 50;
    yOffset = 20;

    mustachePic.style.left = `${xPos - xOffset}px`;
    mustachePic.style.top = `${yPos - yOffset}px`;

}

catPic.addEventListener("click", CatClickMustache);
