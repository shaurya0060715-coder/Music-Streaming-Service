// =============================
//      AeroSwift Lyrics
// =============================

// Select elements
const title = document.querySelector("h1");
const lyrics = document.querySelector("pre");
const audio = document.querySelector("audio");

// =============================
// Random Lyrics Color Animation
// =============================

const colors = [
    "#ffffff",
    "#60a5fa",
    "#f472b6",
    "#34d399",
    "#facc15",
    "#c084fc"
];

setInterval(() => {

    const randomColor =
        colors[Math.floor(Math.random() * colors.length)];

    lyrics.style.transition = "1s";
    lyrics.style.color = randomColor;

}, 2500);

// =============================
// Title Click Animation
// =============================

title.addEventListener("click", () => {

    title.style.transform = "scale(1.15) rotate(2deg)";

    setTimeout(() => {

        title.style.transform = "scale(1)";

    }, 300);

});

// =============================
// Audio Reactive Glow
// =============================

audio.addEventListener("play", () => {

    lyrics.style.boxShadow =
        "0 0 40px rgba(96,165,250,0.7)";

});

audio.addEventListener("pause", () => {

    lyrics.style.boxShadow =
        "0 8px 32px rgba(0,0,0,0.4)";

});

// =============================
// Floating Effect on Mouse Move
// =============================

document.addEventListener("mousemove", (e) => {

    const x = (window.innerWidth / 2 - e.pageX) / 40;
    const y = (window.innerHeight / 2 - e.pageY) / 40;

    lyrics.style.transform =
        `rotateY(${x}deg) rotateX(${-y}deg)`;

});

// =============================
// Fade In Page
// =============================

document.body.style.opacity = 0;

window.addEventListener("load", () => {

    document.body.style.transition = "opacity 1.5s";

    document.body.style.opacity = 1;

});

// =============================
// Console Message
// =============================

console.log("🚀 AeroSwift Lyrics Loaded");