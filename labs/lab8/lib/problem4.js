const catEl = document.querySelector("#cat");

// The image above is the WALKING cat. When the cat stops, switch to a STATIC cat.
const staticCatSrc =
    "https://www.kasandbox.org/programming-images/animals/cat.png";

const speed = 200; // pixels per second (you may tune this)

const startWalk = () => {
    let startTime = null;
    let catWidth = catEl.offsetWidth;

    const walkTheCat = (timestamp) => {
        if (startTime === null) startTime = timestamp;
        const secondsElapsed = (timestamp - startTime) / 1000;

        // TODO 1: Compute how far the cat should have moved (use secondsElapsed
        //         and speed) and apply it with transform: translateX(...)
        let catDistance = secondsElapsed * speed;

        // TODO 2: Compute the stopping distance from window.innerWidth, minus the
        //         cat's own width, so the cat rests flush at the RIGHT EDGE.
        //         Do NOT hardcode a pixel value. When the cat reaches it, clamp
        //         to the edge and STOP (do not request another frame).
        let stoppingDistance = window.innerWidth - catWidth;

        // TODO 3: When the cat stops, swap catEl.src to the static cat image.
        if (catDistance >= stoppingDistance) {
            catDistance = stoppingDistance;
            catEl.transform = `translateX(${catDistance}px)`;
            catEl.style.width = `${catWidth}px`;
            catEl.src = staticCatSrc;
            return;
        }

        // TODO 4: Keep the SAME width after the swap so the image does not jump.
        catEl.style.width = `${catWidth}px`;
        catEl.style.transform = `translateX(${catDistance}px)`;

        // Keep the animation running while the cat is still walking:
        requestAnimationFrame(walkTheCat);
    };

    requestAnimationFrame(walkTheCat);
};

window.addEventListener("load", startWalk);

