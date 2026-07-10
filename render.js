// =============================
//      AeroSwift Home JS
// =============================

// Select Elements
const title = document.querySelector("h1");
const description = document.querySelector("h4");
const links = document.querySelectorAll("a");

// =============================
// Smooth Fade In
// =============================

document.body.style.opacity = 0;

window.addEventListener("load", () => {

    document.body.style.transition = "opacity 1.5s";

    document.body.style.opacity = 1;

});

// =============================
// Title Animation
// =============================

setInterval(() => {

    title.style.transform = "scale(1.04)";

    setTimeout(() => {

        title.style.transform = "scale(1)";

    }, 600);

}, 3000);

// =============================
// Typing Glow Effect
// =============================

description.addEventListener("mouseover", () => {

    description.style.boxShadow =
        "0 0 30px rgba(96,165,250,0.5)";

});

description.addEventListener("mouseout", () => {

    description.style.boxShadow = "none";

});

// =============================
// Floating Mouse Effect
// =============================

document.addEventListener("mousemove", (e) => {

    const x = (window.innerWidth / 2 - e.pageX) / 50;
    const y = (window.innerHeight / 2 - e.pageY) / 50;

    title.style.transform =
        `translate(${x}px, ${y}px)`;

});

// =============================
// Link Hover Sound Feel
// =============================

links.forEach(link => {

    link.addEventListener("mouseover", () => {

        link.style.transform = "scale(1.08)";

    });

    link.addEventListener("mouseout", () => {

        link.style.transform = "scale(1)";

    });

});

// =============================
// Welcome Console Message
// =============================

console.log("🎵 AeroSwift Home Loaded Successfully");