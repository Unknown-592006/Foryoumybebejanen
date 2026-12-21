
const sceneOne = document.getElementById("sceneOne");
const sceneTwo = document.getElementById("sceneTwo");
const sceneThree = document.getElementById("sceneThree");

const petalHeart = document.getElementById("petalHeart");
const petalLayer = document.getElementById("petalLayer");

const startButton = document.getElementById("startButton");
const envelopeButton = document.getElementById("envelopeButton");
const replayButton = document.getElementById("replayButton");

let petalTimer;
let sceneBusy = false;


// RANDOM NUMBER FUNCTION

function random(min, max) {
    return Math.random() * (max - min) + min;
}


// ======================================
// SCENE 1: CREATE HEART USING PETALS
// ======================================

function buildPetalHeart() {

    petalHeart.innerHTML = "";

    const total = 145;

    for (let i = 0; i < total; i++) {

        const t = (Math.PI * 2 * i) / total;

        // Heart-shaped mathematical curve

        const x = 16 * Math.pow(Math.sin(t), 3);

        const y =
            13 * Math.cos(t)
            - 5 * Math.cos(2 * t)
            - 2 * Math.cos(3 * t)
            - Math.cos(4 * t);

        const petal = document.createElement("span");

        petal.className = "heart-petal";

        const hx = (x / 18) * 155;
        const hy = (-y / 17) * 145;

        petal.style.setProperty("--hx", `${hx}px`);
        petal.style.setProperty("--hy", `${hy}px`);

        petal.style.setProperty(
            "--sx",
            `${random(-220, 220)}px`
        );

        petal.style.setProperty(
            "--sy",
            `${random(-230, 230)}px`
        );

        petal.style.setProperty(
            "--rot",
            `${random(-160, 160)}deg`
        );

        petal.style.setProperty(
            "--delay",
            `${random(0, 1.25)}s`
        );

        petal.style.opacity = random(.65, 1);

        petalHeart.appendChild(petal);

    }

}


// ======================================
// FALLING PINK PETALS
// ======================================

function createFallingPetal() {

    const petal = document.createElement("span");

    petal.className = "falling-petal";

    petal.style.left = `${random(0, 100)}%`;

    petal.style.width = `${random(8, 16)}px`;

    petal.style.height = `${random(13, 24)}px`;

    petal.style.animationDuration = `${random(7, 14)}s`;

    petal.style.setProperty(
        "--drift",
        `${random(-120, 120)}px`
    );

    petal.style.setProperty(
        "--spin",
        `${random(180, 720)}deg`
    );

    petalLayer.appendChild(petal);

    window.setTimeout(() => {

        petal.remove();

    }, 15000);

}


// START PETAL ANIMATION

function startPetals() {

    if (petalTimer) {

        window.clearInterval(petalTimer);

    }

    // Initial petals

    for (let i = 0; i < 18; i++) {

        window.setTimeout(
            createFallingPetal,
            i * 180
        );

    }

    // Continuous falling petals

    petalTimer = window.setInterval(
        createFallingPetal,
        520
    );

}


// ======================================
// SCENE TRANSITION
// ======================================

function showScene(from, to) {

    from.classList.add("leaving");

    window.setTimeout(() => {

        from.classList.remove("active", "leaving");

        to.classList.add("active");

        sceneBusy = false;

    }, 620);

}


// ======================================
// SCENE 1 TO SCENE 2
// ======================================

startButton.addEventListener("click", () => {

    if (sceneBusy) return;

    sceneBusy = true;

    showScene(sceneOne, sceneTwo);

});


// ======================================
// SCENE 2: OPEN ENVELOPE
// ======================================

envelopeButton.addEventListener("click", () => {

    if (sceneBusy) return;

    if (envelopeButton.classList.contains("opening")) {
        return;
    }

    sceneBusy = true;

    // Open the envelope

    envelopeButton.classList.add("opening");

    // Reveal the letter

    window.setTimeout(() => {

        showScene(sceneTwo, sceneThree);

        document.querySelector(".letter-card").scrollTop = 0;

    }, 850);

});


// ======================================
// REPLAY THE SURPRISE
// ======================================

replayButton.addEventListener("click", () => {

    if (sceneBusy) return;

    sceneBusy = true;

    // Reset envelope

    envelopeButton.classList.remove("opening");

    // Rebuild heart

    buildPetalHeart();

    // Return to first scene

    showScene(sceneThree, sceneOne);

});


// ======================================
// INITIALIZE WEBSITE
// ======================================

buildPetalHeart();

startPetals();
