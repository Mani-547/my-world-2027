
/* =========================================================
   MY WORLD 2027 ❤️
   Complete Updated JavaScript
   Countdown • Fireworks • Music • Memories • Love Story
   ========================================================= */

"use strict";


/* =========================================================
   1. BACKGROUND STARS
   ========================================================= */

const starsContainer = document.getElementById("stars");

if (starsContainer) {
    const starCount = window.innerWidth < 600 ? 65 : 100;

    for (let i = 0; i < starCount; i++) {
        const star = document.createElement("span");
        star.className = "star";
        star.style.left = `${Math.random() * 100}%`;
        star.style.top = `${Math.random() * 100}%`;
        star.style.animationDelay = `${Math.random() * 4}s`;
        star.style.animationDuration = `${2.5 + Math.random() * 3}s`;
        starsContainer.appendChild(star);
    }
}


/* =========================================================
   2. FLOATING HEARTS
   ========================================================= */

const heartsContainer = document.getElementById("hearts");

function createHeart() {
    if (!heartsContainer || document.hidden) return;

    if (heartsContainer.children.length >= 18) {
        heartsContainer.firstElementChild?.remove();
    }

    const heart = document.createElement("span");
    heart.className = "floating-heart";
    heart.textContent = Math.random() > 0.5 ? "♡" : "♥";
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.fontSize = `${12 + Math.random() * 15}px`;

    const duration = 9 + Math.random() * 8;
    heart.style.animationDuration = `${duration}s`;

    heartsContainer.appendChild(heart);

    setTimeout(() => heart.remove(), duration * 1000 + 500);
}

createHeart();
setInterval(createHeart, 1100);


/* =========================================================
   3. SCREEN NAVIGATION AND STORY SETTINGS
   ========================================================= */

const openButton = document.getElementById("openSurprise");
const welcome = document.getElementById("welcome");
const envelopeWrapper = document.getElementById("envelopeWrapper");

const screens = document.querySelectorAll(".story-screen");

let envelopeOpened = false;
let storyTimer = null;
let activeSkipButton = null;
let chingariStarted = false;

const storyDurations = {
    loveLetter: 45,
    surprise: 65,
    apology: 35,
    thankYouPage: 20
};

const storyNextScreens = {
    loveLetter: "surprise",
    surprise: "apology",
    apology: "foreverQuestion",
    thankYouPage: "finalSurprise"
};

const audioFadeTimers = new WeakMap();


/* =========================================================
   4. AUDIO FADE FUNCTION
   ========================================================= */

function fadeAudio(audio, targetVolume, duration = 3000, pauseAtEnd = false) {
    if (!audio) return;

    const previousTimer = audioFadeTimers.get(audio);

    if (previousTimer) clearInterval(previousTimer);

    const startVolume = audio.volume;
    const steps = 30;
    let step = 0;

    const fadeTimer = setInterval(() => {
        step++;

        const progress = step / steps;

        audio.volume = Math.max(
            0,
            Math.min(
                1,
                startVolume + (targetVolume - startVolume) * progress
            )
        );

        if (step >= steps) {
            clearInterval(fadeTimer);
            audioFadeTimers.delete(audio);

            audio.volume = targetVolume;

            if (pauseAtEnd) audio.pause();
        }
    }, duration / steps);

    audioFadeTimers.set(audio, fadeTimer);
}


/* =========================================================
   5. CHINGARI BACKGROUND MUSIC
   ========================================================= */

function startChingariMusic() {
    const newYearMusic = document.getElementById("newYearMusic");
    const chingariMusic = document.getElementById("storyMusic");

    if (!chingariMusic) {
        console.warn('Missing audio element: id="storyMusic"');
        return;
    }

    if (chingariStarted) return;

    chingariStarted = true;

    chingariMusic.loop = false;
    chingariMusic.volume = 0;
    chingariMusic.currentTime = 0;

    const playPromise = chingariMusic.play();

    if (playPromise) {
        playPromise
            .then(() => fadeAudio(chingariMusic, 0.55, 3000))
            .catch(error => {
                console.log("Chingari playback was blocked:", error);
            });
    }

    if (newYearMusic && !newYearMusic.paused) {
        fadeAudio(newYearMusic, 0, 3000, true);
    }
}


/* =========================================================
   6. AUTOMATIC STORY AND SKIP BUTTONS
   ========================================================= */

function removeActiveSkipButton() {
    if (activeSkipButton) {
        activeSkipButton.remove();
        activeSkipButton = null;
    }
}

// function addSkipButton(screenId) {
//     const screen = document.getElementById(screenId);

//     if (!screen) return;

//     removeActiveSkipButton();

//     const nextScreenId = storyNextScreens[screenId];

//     if (!nextScreenId) return;

//     screen.querySelectorAll(".next-screen-button[data-next]").forEach(button => {
//         button.style.display = "none";
//     });

//     const skipButton = document.createElement("button");

//     skipButton.type = "button";
//     skipButton.className = "auto-skip-button";
//     skipButton.textContent = "Skip to Next ✦";

//     skipButton.addEventListener("click", () => {
//         showScreen(nextScreenId);
//     });

//     screen.appendChild(skipButton);
//     activeSkipButton = skipButton;
// }

function startAutomaticStory(screenId) {
    if (storyTimer) clearTimeout(storyTimer);

    storyTimer = null;

    //addSkipButton(screenId);

    const duration = storyDurations[screenId];
    const nextScreenId = storyNextScreens[screenId];

    if (!duration || !nextScreenId) return;

    storyTimer = setTimeout(() => {
        showScreen(nextScreenId);
    }, duration * 1000);
}


/* =========================================================
   7. STORY REVEAL ANIMATIONS
   ========================================================= */

function activateStoryAnimations() {
    const activeScreen = document.querySelector(
        ".story-screen.active-screen"
    );

    if (!activeScreen) return;

    activeScreen.querySelectorAll(".reveal").forEach((element, index) => {
        element.classList.remove("visible");

        setTimeout(() => {
            if (element.closest(".story-screen") === activeScreen) {
                element.classList.add("visible");
            }
        }, index * 120);
    });
}


/* =========================================================
   8. MEMORY PHOTO SLIDESHOW
   ========================================================= */

let slideshowTimer = null;
let slideshowTransitionTimer = null;
let currentMemoryIndex = 0;

const memoryCards = document.querySelectorAll(".memory-card");
const memoryGrid = document.querySelector(".memory-grid");

function createMemoryCounter() {
    if (!memoryGrid || document.getElementById("memoryCounter")) return;

    const counter = document.createElement("div");

    counter.className = "memory-counter";
    counter.id = "memoryCounter";

    counter.innerHTML =
        `<span>01</span> / ${String(memoryCards.length).padStart(2, "0")}`;

    memoryGrid.insertAdjacentElement("beforebegin", counter);
}

function displayMemory(index) {
    if (!memoryCards.length || !memoryCards[index]) return;

    const nextCard = memoryCards[index];

    memoryCards.forEach(card => {
        card.classList.remove("slideshow-active");
    });

    if (slideshowTransitionTimer) {
        clearTimeout(slideshowTransitionTimer);
    }

    slideshowTransitionTimer = setTimeout(() => {
        const image = nextCard.querySelector("img");

        if (image) {
            image.style.animation = "none";
            void image.offsetWidth;
            image.style.animation = "";
        }

        nextCard.classList.add("slideshow-active");

        const counter = document.getElementById("memoryCounter");

        if (counter) {
            counter.innerHTML =
                `<span>${String(index + 1).padStart(2, "0")}</span> / ${String(memoryCards.length).padStart(2, "0")}`;
        }
    }, index === 0 ? 50 : 750);
}

function startMemorySlideshow() {
    if (!memoryCards.length) return;

    stopMemorySlideshow();

    currentMemoryIndex = 0;

    memoryCards.forEach(card => {
        card.classList.remove("slideshow-active");
    });

    createMemoryCounter();
    displayMemory(0);

    slideshowTimer = setInterval(() => {
        if (currentMemoryIndex >= memoryCards.length - 1) {
            stopMemorySlideshow();
            return;
        }

        currentMemoryIndex++;
        displayMemory(currentMemoryIndex);

    }, 4300);
}

function stopMemorySlideshow() {
    if (slideshowTimer) {
        clearInterval(slideshowTimer);
        slideshowTimer = null;
    }

    if (slideshowTransitionTimer) {
        clearTimeout(slideshowTransitionTimer);
        slideshowTransitionTimer = null;
    }
}


/* =========================================================
   9. SHOW SCREEN
   ========================================================= */

function showScreen(screenId) {
    const nextScreen = document.getElementById(screenId);

    if (!nextScreen || !nextScreen.classList.contains("story-screen")) {
        console.error("Screen not found:", screenId);
        return;
    }

    // Protect the love letter from being opened before midnight.
    if (screenId === "loveLetter" && !celebrationShown) {
        console.warn("The love letter is locked until the countdown ends.");
        return;
    }

    // Do not automatically leave the question page.
    if (storyTimer) {
        clearTimeout(storyTimer);
        storyTimer = null;
    }

    removeActiveSkipButton();

    screens.forEach(screen => {
        screen.classList.remove("active-screen");
    });

    nextScreen.classList.add("active-screen");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    activateStoryAnimations();

    // Start Chingari only once.
    if (screenId === "loveLetter") {
        startChingariMusic();
    }

    // Start the photo slideshow only on the memories page.
    if (screenId === "surprise") {
        startMemorySlideshow();
    } else {
        stopMemorySlideshow();
    }

    // Automatic story pages.
    if (storyDurations[screenId]) {
        startAutomaticStory(screenId);
    }

    // Prepare New Year fireworks.
    if (screenId === "newYear") {
        resizeCanvas();

        if (Date.now() >= newYearDate) {
            showNewYearCelebration();
            startFireworks();
        }
    }
}


/* =========================================================
   10. OPEN THE ENVELOPE
   ========================================================= */

if (openButton && envelopeWrapper && welcome) {
    openButton.addEventListener("click", () => {
        if (envelopeOpened) return;

        envelopeOpened = true;
        openButton.disabled = true;

        envelopeWrapper.classList.add("open");
        openButton.innerHTML = "Opening Your Surprise... ♡";

        setTimeout(() => {
            welcome.classList.add("fade-out");
        }, 1800);

        setTimeout(() => {
            welcome.style.display = "none";
            showScreen("newYear");
        }, 3000);
    });
}


/* =========================================================
   11. NEXT SCREEN BUTTONS
   ========================================================= */

document.querySelectorAll(
    ".next-screen-button[data-next]"
).forEach(button => {
    button.addEventListener("click", () => {
        const nextScreen = button.dataset.next;

        if (nextScreen) {
            showScreen(nextScreen);
        }
    });
});


/* =========================================================
   12. LOVE LETTER OPENING
   ========================================================= */

const readLetterButton = document.getElementById("readLetter");
const letterPaper = document.querySelector(".letter-paper");

if (readLetterButton && letterPaper) {
    readLetterButton.addEventListener("click", () => {
        if (letterPaper.classList.contains("opened")) return;

        letterPaper.classList.add("opened");

        readLetterButton.textContent = "My Heart Is Yours ❤️";
        readLetterButton.disabled = true;
    });
}


/* =========================================================
   13. NEW YEAR COUNTDOWN — INDIA TIME
   ========================================================= */

const countdown = document.getElementById("countdown");
const afterNewYearButton = document.getElementById("afterNewYear");

const newYearDate = new Date(
    "2027-01-01T00:00:00+05:30"
).getTime();

let countdownTimer = null;
let celebrationShown = false;

// Lock the heart button immediately when the page loads.
if (afterNewYearButton) {
    afterNewYearButton.disabled = true;
    afterNewYearButton.hidden = true;
}

function showNewYearCelebration() {
    if (celebrationShown) return;

    celebrationShown = true;

    const newYearMusic = document.getElementById("newYearMusic");

    if (newYearMusic) {
        newYearMusic.volume = 0.45;
        newYearMusic.currentTime = 0;

        newYearMusic.play().catch(error => {
            console.log("New Year music playback was blocked:", error);
        });
    }

    if (countdown) {
        countdown.innerHTML = `
            <div class="new-year-wish">

                <div class="wish-sparkle">✧ ✨ ♡ ✨ ✧</div>

                <h2 class="happy-new-year">
                    HAPPY NEW YEAR 2027!
                </h2>

                <div class="special-name">
                    <span class="hema-name">HEMA</span>
                    <span class="amma-name">♡ AMMA ♡</span>
                </div>

                <div class="wish-sparkle">✦ ✧ ✦</div>

            </div>
        `;
    }

    // Unlock only after the real countdown has completed.
    if (afterNewYearButton) {
        afterNewYearButton.hidden = false;
        afterNewYearButton.disabled = false;
    }

    const newYearScreen = document.getElementById("newYear");

    if (newYearScreen) {
        newYearScreen.classList.add("photo-reveal");
    }

    if (countdownTimer) {
        clearInterval(countdownTimer);
        countdownTimer = null;
    }
}

function updateCountdown() {
    if (celebrationShown || !countdown) return;

    const difference = newYearDate - Date.now();

    if (difference <= 0) {
        showNewYearCelebration();

        const newYearScreen = document.getElementById("newYear");

        if (
            newYearScreen &&
            newYearScreen.classList.contains("active-screen")
        ) {
            startFireworks();
        }

        return;
    }

    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (difference / 1000) % 60
    );

    countdown.innerHTML = `
        <div class="countdown-grid">

            <div class="countdown-box">
                <span>${String(days).padStart(2, "0")}</span>
                <small>Days</small>
            </div>

            <div class="countdown-box">
                <span>${String(hours).padStart(2, "0")}</span>
                <small>Hours</small>
            </div>

            <div class="countdown-box">
                <span>${String(minutes).padStart(2, "0")}</span>
                <small>Minutes</small>
            </div>

            <div class="countdown-box">
                <span>${String(seconds).padStart(2, "0")}</span>
                <small>Seconds</small>
            </div>

        </div>

        <p class="countdown-message">
            Something beautiful is waiting for you... ❤️
        </p>
    `;
}

updateCountdown();
countdownTimer = setInterval(updateCountdown, 1000);


/* =========================================================
   14. FIREWORKS SETTINGS
   ========================================================= */

const canvas = document.getElementById("fireworksCanvas");

const ctx = canvas ? canvas.getContext("2d", {
    alpha: true
}) : null;

let canvasWidth = window.innerWidth;
let canvasHeight = window.innerHeight;

let pixelRatio = Math.min(
    window.devicePixelRatio || 1,
    1.5
);

let fireworks = [];
let particles = [];
let goldenRain = [];

let fireworksRunning = false;
let fireworksFrame = null;

let fireworksEndTime = 0;
let lastLaunch = 0;

const MAX_PARTICLES = 400;
const MAX_FIREWORKS = 3;
const FIREWORK_DURATION = 18000;


/* =========================================================
   15. CANVAS RESIZE
   ========================================================= */

function resizeCanvas() {
    if (!canvas || !ctx) return;

    canvasWidth = window.innerWidth;
    canvasHeight = window.innerHeight;

    pixelRatio = Math.min(
        window.devicePixelRatio || 1,
        1.5
    );

    canvas.width = Math.round(canvasWidth * pixelRatio);
    canvas.height = Math.round(canvasHeight * pixelRatio);

    canvas.style.width = `${canvasWidth}px`;
    canvas.style.height = `${canvasHeight}px`;

    ctx.setTransform(
        pixelRatio,
        0,
        0,
        pixelRatio,
        0,
        0
    );
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();


/* =========================================================
   16. FIREWORK ROCKET CLASS
   ========================================================= */

class Firework {
    constructor() {
        this.x = canvasWidth * (0.12 + Math.random() * 0.76);
        this.y = canvasHeight + 10;

        this.targetX = canvasWidth * (0.12 + Math.random() * 0.76);
        this.targetY = canvasHeight * (0.12 + Math.random() * 0.48);

        this.speed = 10 + Math.random() * 5;

        this.angle = Math.atan2(
            this.targetY - this.y,
            this.targetX - this.x
        );

        this.velocityX = Math.cos(this.angle) * this.speed;
        this.velocityY = Math.sin(this.angle) * this.speed;

        this.hue = Math.floor(Math.random() * 360);

        this.trail = [];
        this.exploded = false;
        this.isHeart = Math.random() < 0.16;
    }

    update() {
        this.trail.push({
            x: this.x,
            y: this.y
        });

        if (this.trail.length > 5) {
            this.trail.shift();
        }

        this.x += this.velocityX;
        this.y += this.velocityY;

        const reachedTarget =
            this.y <= this.targetY ||
            (
                this.x >= this.targetX - 8 &&
                this.x <= this.targetX + 8
            );

        if (reachedTarget) {
            this.exploded = true;

            if (this.isHeart) {
                createHeartExplosion(this.x, this.y, this.hue);
            } else {
                createExplosion(this.x, this.y, this.hue);
            }

            createGoldenRain(this.x, this.y);
        }
    }

    draw() {
        if (!ctx) return;

        ctx.beginPath();

        this.trail.forEach((point, index) => {
            if (index === 0) {
                ctx.moveTo(point.x, point.y);
            } else {
                ctx.lineTo(point.x, point.y);
            }
        });

        ctx.strokeStyle = `hsla(${this.hue}, 100%, 75%, 0.55)`;
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(this.x, this.y, 2.5, 0, Math.PI * 2);

        ctx.fillStyle = "#fff7df";
        ctx.fill();
    }
}


/* =========================================================
   17. FIREWORK PARTICLE CLASS
   ========================================================= */

class Particle {
    constructor(x, y, hue, options = {}) {
        this.x = x;
        this.y = y;

        const angle = Math.random() * Math.PI * 2;
        const speed = options.speed || (3 + Math.random() * 7);

        this.velocityX = Math.cos(angle) * speed;
        this.velocityY = Math.sin(angle) * speed;

        this.hue = hue + (Math.random() * 35 - 17);

        this.friction = 0.985;
        this.gravity = 0.075;

        this.alpha = 1;
        this.decay = 0.009 + Math.random() * 0.009;

        this.radius = 1.3 + Math.random() * 2.1;
        this.twinkle = Math.random() > 0.7;
    }

    update() {
        this.velocityX *= this.friction;
        this.velocityY *= this.friction;

        this.velocityY += this.gravity;

        this.x += this.velocityX;
        this.y += this.velocityY;

        this.alpha -= this.decay;
    }

    draw() {
        if (!ctx || this.alpha <= 0) return;

        ctx.globalAlpha = Math.max(0, this.alpha);

        ctx.beginPath();

        ctx.arc(
            this.x,
            this.y,
            this.radius,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = `hsl(${this.hue}, 100%, ${this.twinkle ? 80 : 65}%)`;
        ctx.fill();

        ctx.globalAlpha = 1;
    }
}


/* =========================================================
   18. FIREWORK EXPLOSIONS
   ========================================================= */

function createExplosion(x, y, hue) {
    if (particles.length >= MAX_PARTICLES) return;

    const available = MAX_PARTICLES - particles.length;

    const count = Math.min(
        65 + Math.floor(Math.random() * 25),
        available
    );

    for (let i = 0; i < count; i++) {
        particles.push(
            new Particle(x, y, hue, {
                speed: 3 + Math.random() * 8
            })
        );
    }
}

function createHeartExplosion(x, y, hue) {
    if (particles.length >= MAX_PARTICLES) return;

    const available = MAX_PARTICLES - particles.length;
    const count = Math.min(90, available);

    for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count;

        const heartX = 16 * Math.pow(Math.sin(angle), 3);

        const heartY = -(
            13 * Math.cos(angle) -
            5 * Math.cos(2 * angle) -
            2 * Math.cos(3 * angle) -
            Math.cos(4 * angle)
        );

        const particle = new Particle(x, y, hue);

        particle.velocityX = heartX * 0.45;
        particle.velocityY = heartY * 0.45;

        particle.gravity = 0.035;
        particle.decay = 0.008 + Math.random() * 0.005;
        particle.radius = 2;

        particles.push(particle);
    }
}


/* =========================================================
   19. GOLDEN SPARKLES
   ========================================================= */

function createGoldenRain(x, y) {
    if (goldenRain.length > 90) return;

    for (let i = 0; i < 3; i++) {
        goldenRain.push({
            x: x + (Math.random() - 0.5) * 45,
            y: y + (Math.random() - 0.5) * 35,

            velocityX: (Math.random() - 0.5) * 2,
            velocityY: 1 + Math.random() * 2.5,

            alpha: 1,
            size: 1 + Math.random() * 2
        });
    }
}

function drawGoldenRain() {
    if (!ctx) return;

    for (let i = goldenRain.length - 1; i >= 0; i--) {
        const spark = goldenRain[i];

        spark.x += spark.velocityX;
        spark.y += spark.velocityY;

        spark.velocityY += 0.025;
        spark.alpha -= 0.012;

        if (spark.alpha <= 0) {
            goldenRain.splice(i, 1);
            continue;
        }

        ctx.globalAlpha = spark.alpha;

        ctx.beginPath();
        ctx.arc(spark.x, spark.y, spark.size, 0, Math.PI * 2);

        ctx.fillStyle = "#ffe5a5";
        ctx.fill();
    }

    ctx.globalAlpha = 1;
}


/* =========================================================
   20. FIREWORK ANIMATION LOOP
   ========================================================= */

function animateFireworks(timestamp) {
    if (!ctx || !canvas || !fireworksRunning) {
        fireworksRunning = false;
        return;
    }

    ctx.globalCompositeOperation = "destination-out";
    ctx.fillStyle = "rgba(0, 0, 0, 0.28)";
    ctx.fillRect(0, 0, canvasWidth, canvasHeight);

    ctx.globalCompositeOperation = "lighter";

    if (
        timestamp - lastLaunch > 350 &&
        fireworks.length < MAX_FIREWORKS &&
        Date.now() < fireworksEndTime
    ) {
        fireworks.push(new Firework());
        lastLaunch = timestamp;
    }

    for (let i = fireworks.length - 1; i >= 0; i--) {
        const rocket = fireworks[i];

        rocket.update();
        rocket.draw();

        if (rocket.exploded) {
            fireworks.splice(i, 1);
        }
    }

    for (let i = particles.length - 1; i >= 0; i--) {
        const particle = particles[i];

        particle.update();
        particle.draw();

        if (particle.alpha <= 0) {
            particles.splice(i, 1);
        }
    }

    drawGoldenRain();

    ctx.globalCompositeOperation = "source-over";

    const celebrationFinished =
        Date.now() >= fireworksEndTime &&
        fireworks.length === 0 &&
        particles.length === 0 &&
        goldenRain.length === 0;

    if (celebrationFinished) {
        fireworksRunning = false;
        ctx.clearRect(0, 0, canvasWidth, canvasHeight);
        return;
    }

    fireworksFrame = requestAnimationFrame(animateFireworks);
}


/* =========================================================
   21. START FIREWORKS
   ========================================================= */

function startFireworks() {
    if (!canvas || !ctx || fireworksRunning) return;

    resizeCanvas();

    fireworks = [];
    particles = [];
    goldenRain = [];

    ctx.clearRect(0, 0, canvasWidth, canvasHeight);

    fireworksRunning = true;

    fireworksEndTime = Date.now() + FIREWORK_DURATION;
    lastLaunch = 0;

    fireworksFrame = requestAnimationFrame(animateFireworks);
}


/* =========================================================
   PREVIEW NEW YEAR WISH BUTTON
   ========================================================= */



/* =========================================================
   22. TEST FIREWORKS BUTTON
   ========================================================= */

const testFireworksButton = document.getElementById("testFireworks");

if (testFireworksButton) {
    testFireworksButton.addEventListener("click", () => {
        startFireworks();
    });
}


/* =========================================================
   23. FOREVER QUESTION — YES BUTTON
   ========================================================= */

const yesForeverButton = document.getElementById("yesForever");

if (yesForeverButton) {
    yesForeverButton.addEventListener("click", () => {
        if (yesForeverButton.disabled) return;

        yesForeverButton.disabled = true;

        // Stop the question page timer if one exists.
        if (storyTimer) {
            clearTimeout(storyTimer);
            storyTimer = null;
        }

        showScreen("thankYouPage");
    });
}


/* =========================================================
   24. FINAL HEART ANIMATION
   ========================================================= */

const finalHeart = document.querySelector(".final-heart");

if (finalHeart) {
    finalHeart.addEventListener("click", () => {
        finalHeart.classList.remove("heart-pop");

        void finalHeart.offsetWidth;

        finalHeart.classList.add("heart-pop");
    });
}


/* =========================================================
   25. INITIAL SCREEN SETUP
   ========================================================= */

// Welcome screen first.
if (welcome) {
    welcome.style.display = "flex";
}

// Hide all story screens initially.
screens.forEach(screen => {
    screen.classList.remove("active-screen");
});

// Lock the New Year button until midnight.
if (afterNewYearButton) {
    afterNewYearButton.disabled = true;
    afterNewYearButton.hidden = true;
}

// Do not automatically move away from the forever question.
// It waits for her YES click.

console.log(
    "%c MY WORLD 2027 ❤️ ",
    "background:#32172f;color:#ffd2e3;padding:10px 18px;border-radius:8px;font-size:16px;font-weight:bold;"
);

console.log(
    "%c A little website made with a lot of love. ✨ ",
    "color:#f5d69a;font-size:12px;"
);
