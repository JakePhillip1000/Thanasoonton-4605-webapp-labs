const planet = document.createElement("div");
planet.classList.add("planet");
planet.style.background = "gray";

const moon = document.createElement("div");
moon.classList.add("moon");
moon.style.background = "yellow"

const planetText = document.createElement("div");
planetText.textContent = "The planet and the moon";
planetText.style.color = "white";


document.body.appendChild(planet);
planet.appendChild(moon);
document.body.appendChild(planetText)
