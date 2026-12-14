
/* =================================
   Sammie & TIANIA
   INTERACTIVE EXPERIENCE
================================= */

/* BACKGROUND MUSIC PLAYER */

const music = document.getElementById("backgroundMusic");
const musicToggle = document.getElementById("musicToggle");
const musicIcon = document.getElementById("musicIcon");
const musicText = document.getElementById("musicText");

musicToggle.addEventListener("click", async () => {

    if (music.paused) {

        try {
            await music.play();

            musicToggle.classList.add("playing");
            musicIcon.textContent = "♫";
            musicText.textContent = "NOW PLAYING";

            musicToggle.setAttribute(
                "aria-label",
                "Pause background music"
            );

        } catch (error) {
            musicText.textContent = "TRY AGAIN";
            console.error("Music playback failed:", error);
        }

    } else {

        music.pause();

        musicToggle.classList.remove("playing");
        musicIcon.textContent = "♫";
        musicText.textContent = "PLAY MUSIC";

        musicToggle.setAttribute(
            "aria-label",
            "Play background music"
        );

    }

});

// 1. LIVE RELATIONSHIP COUNTER

const relationshipStart = new Date(2025, 11, 12, 0, 0, 0);

function updateRelationshipTimer() {

    const now = new Date();

    let difference = Math.max(
        0,
        now.getTime() - relationshipStart.getTime()
    );

    const totalSeconds = Math.floor(difference / 1000);

    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    document.getElementById("days").textContent =
        String(days).padStart(3, "0");

    document.getElementById("hours").textContent =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").textContent =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").textContent =
        String(seconds).padStart(2, "0");
}

updateRelationshipTimer();

setInterval(updateRelationshipTimer, 1000);


// 2. SCROLL REVEAL ANIMATIONS

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
    (entries, observer) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);
            }

        });

    },
    {
        threshold: 0.12
    }
);

revealElements.forEach((element) => {
    revealObserver.observe(element);
});


// 3. ANNIVERSARY SURPRISE

const surpriseButton = document.getElementById("surpriseBtn");
const surpriseMessage = document.getElementById("surpriseMessage");

surpriseButton.addEventListener("click", () => {

    surpriseMessage.classList.toggle("show");

    if (surpriseMessage.classList.contains("show")) {

        surpriseButton.textContent = "A Little More Love ♡";

        createParticles(35);

        surpriseMessage.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    } else {

        surpriseButton.textContent = "Open Your Little Surprise ♡";

    }

});


// 4. FLOATING PARTICLE ANIMATION

function createParticles(amount = 15) {

    const symbols = ["♡", "✧", "♥", "✦"];

    for (let i = 0; i < amount; i++) {

        const particle = document.createElement("span");

        particle.classList.add("particle");

        particle.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        particle.style.left = Math.random() * 100 + "vw";
        particle.style.top = (55 + Math.random() * 35) + "vh";

        particle.style.fontSize =
            (12 + Math.random() * 22) + "px";

        particle.style.animationDelay =
            Math.random() * 0.8 + "s";

        document.body.appendChild(particle);

        setTimeout(() => {
            particle.remove();
        }, 3500);

    }

}


// 5. VIDEO INTERACTION
// Only one video plays at a time.

const videos = document.querySelectorAll("video");

videos.forEach((video) => {

    video.addEventListener("play", () => {

        videos.forEach((otherVideo) => {

            if (otherVideo !== video) {
                otherVideo.pause();
            }

        });

    });

});


// 6. NAVIGATION SCROLL EFFECT

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 60) {

        navbar.style.background =
            "rgba(30, 17, 39, 0.88)";

        navbar.style.borderColor =
            "rgba(244, 168, 201, 0.22)";

    } else {

        navbar.style.background = "";

        navbar.style.borderColor = "";

    }

}, { passive: true });


// 7. SUBTLE POINTER GLOW

const canHover = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
).matches;

if (canHover) {

    document.addEventListener("mousemove", (event) => {

        const x = (event.clientX / window.innerWidth) * 100;
        const y = (event.clientY / window.innerHeight) * 100;

        document.body.style.background = `
            radial-gradient(
                circle at ${x}% ${y}%,
                rgba(180, 105, 153, 0.055),
                transparent 35%
            ),
            #160e1d
        `;

    });

}


// 8. INITIAL PAGE EXPERIENCE

window.addEventListener("load", () => {

    document.body.classList.add("loaded");

    setTimeout(() => {
        createParticles(12);
    }, 1000);

});

console.log(
    "Sammie & Tiana | A beautiful story continues. ♡"
);
