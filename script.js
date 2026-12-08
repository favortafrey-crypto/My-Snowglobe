// ======================================
// ELEMENTS
// ======================================

const globe = document.querySelector("#globe");
const button = document.querySelector("#shake");
const message = document.querySelector("#message");

const music = document.querySelector("#winter-music");
const soundToggle = document.querySelector("#sound-toggle");

const canvas = document.querySelector("#snow-canvas");
const ctx = canvas.getContext("2d");


// ======================================
// RANDOM KINDNESS MESSAGES
// ======================================

const messages = [
    "you are someone's favourite person to sit next to.",
    "the thing you are building counts, even half finished.",
    "you are allowed to be a beginner for as long as you need.",
    "someone is going to love what you make.",
    "there is no such thing as an unshakable person, there are just people who rise up so high you forget the fell.",
    "hot chocolate tastes better after a hard day. you've earned one.",
    "when life gets blurry adjust your focus.",
    "it's okay to cry, just don't forget to sit back up and keep pushing forward.",
    "you are not the only one feeling stuck and inadequate, its the price of being brillliant."
];


// ======================================
// SNOWFLAKE SETTINGS
// ======================================

let snowflakes = [];
let burstParticles = [];

let width;
let height;

const snowCount = 110;


// ======================================
// CANVAS RESIZING
// ======================================

function resizeCanvas() {

    width = window.innerWidth;
    height = window.innerHeight;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = width * dpr;
    canvas.height = height * dpr;

    canvas.style.width = width + "px";
    canvas.style.height = height + "px";

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

window.addEventListener("resize", resizeCanvas);

resizeCanvas();


// ======================================
// CREATE SNOWFLAKES
// ======================================

function createSnowflake(startAtTop = false) {

    return {
        x: Math.random() * width,

        y: startAtTop
            ? -Math.random() * height
            : Math.random() * height,

        radius: Math.random() * 3.5 + 1.5,

        speed: Math.random() * 0.45 + 0.2,

        drift: Math.random() * 0.8 - 0.4,

        opacity: Math.random() * 0.45 + 0.45,

        wobble: Math.random() * Math.PI * 2
    };
}


// Create the initial snowfall

for (let i = 0; i < snowCount; i++) {
    snowflakes.push(createSnowflake());
}


// ======================================
// SNOWFALL ANIMATION
// ======================================

function drawSnow() {

    ctx.clearRect(0, 0, width, height);

    // Draw continuous falling snow

    snowflakes.forEach((flake, index) => {

        ctx.beginPath();

        ctx.arc(
            flake.x,
            flake.y,
            flake.radius,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = `rgba(255, 255, 255, ${flake.opacity})`;

        ctx.shadowBlur = 5;
        ctx.shadowColor = "white";
        ctx.fill();
        ctx.shadowBlur = 0;
        // Move snowflake

        flake.y += flake.speed;

        flake.wobble += 0.015;

        flake.x += flake.drift + Math.sin(flake.wobble) * 0.4;

        // Reset when snowflake reaches bottom

        if (flake.y > height + 5) {

            snowflakes[index] = createSnowflake(true);

        }

        if (flake.x > width + 5) {
            flake.x = -5;
        }

        if (flake.x < -5) {
            flake.x = width + 5;
        }

    });


    // Draw extra snow from globe shakes

    burstParticles.forEach((particle, index) => {

        ctx.beginPath();

        ctx.arc(
            particle.x,
            particle.y,
            particle.radius,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = `rgba(255, 255, 255, ${particle.opacity})`;

        ctx.fill();

        particle.x += particle.vx;
        particle.y += particle.vy;

        particle.vy += 0.025;

        particle.opacity -= 0.012;

        if (particle.opacity <= 0) {
            burstParticles.splice(index, 1);
        }

    });

    requestAnimationFrame(drawSnow);
}

drawSnow();


// ======================================
// EXTRA SNOW WHEN GLOBE IS SHAKEN
// ======================================

function createSnowBurst() {

    const rect = globe.getBoundingClientRect();

    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    for (let i = 0; i < 65; i++) {

        const angle = Math.random() * Math.PI * 2;

        const speed = Math.random() * 5 + 1;

        burstParticles.push({

            x: centerX,
            y: centerY,

            vx: Math.cos(angle) * speed,

            vy: Math.sin(angle) * speed - 2,

            radius: Math.random() * 3 + 1,

            opacity: 1

        });

    }
}


// ======================================
// SHAKE THE GLOBE
// ======================================

button.addEventListener("click", () => {

    globe.classList.remove("shaking");

    // Restart animation

    void globe.offsetWidth;

    globe.classList.add("shaking");

    setTimeout(() => {
        globe.classList.remove("shaking");
    }, 600);


    // Show a random kindness message

    const pick = Math.floor(Math.random() * messages.length);

    message.textContent = messages[pick];


    // Create extra snowfall

    createSnowBurst();

});


// ======================================
// BACKGROUND WINTER MUSIC
// ======================================

music.volume = 0.35;

soundToggle.addEventListener("click", async () => {

    if (music.paused) {

        try {

            await music.play();

            soundToggle.textContent = "♫ turn sound off";

        } catch (error) {

            soundToggle.textContent = "♫ try sound again";

            console.error("Music could not play:", error);

        }

    } else {

        music.pause();

        soundToggle.textContent = "♫ turn sound on";

    }

});


// Update button if playback is interrupted

music.addEventListener("pause", () => {

    soundToggle.textContent = "♫ turn sound on";

});

music.addEventListener("play", () => {

    soundToggle.textContent = "♫ turn sound off";

});