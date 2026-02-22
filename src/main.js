import "./style.css";
import { initThree } from "./threeScene";
import gsap from "gsap";

const threeData = initThree();

const isHome = document.body.classList.contains("home");

window.addEventListener("scroll", () => {

    const maxScroll = document.body.scrollHeight - window.innerHeight;
    const progress = window.scrollY / maxScroll;

    if (isHome) {

        // Homepage: cinematic zoom camera
        gsap.to(threeData.camera.position, {
            z: 30 - progress * 12,
            duration: 0.3,
            ease: "power2.out"
        });

    } else {

        // Pagini interne: scale obiect în fundal
        gsap.to(threeData.mesh.scale, {
            x: 1 + progress * 1.5,
            y: 1 + progress * 1.5,
            z: 1 + progress * 1.5,
            duration: 0.3,
            ease: "power2.out"
        });

    }

});

// ================= TIMELINE SCROLL REVEAL =================

const timelineItems = document.querySelectorAll(".timeline-item");

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
        }
    });
}, {
    threshold: 0.3
});

timelineItems.forEach(item => {
    observer.observe(item);
});

let scrollTimeout;

window.addEventListener("scroll", () => {
    if (scrollTimeout) return;

    scrollTimeout = setTimeout(() => {
        handleScroll();
        scrollTimeout = null;
    }, 16);
});

function handleScroll() {
    const maxScroll = document.body.scrollHeight - window.innerHeight;
    const progress = window.scrollY / maxScroll;

    // logica ta aici
}

window.addEventListener("load", () => {
    setTimeout(() => {
        const loader = document.getElementById("loader");
        loader.style.opacity = "0";
        setTimeout(() => loader.remove(), 1000);
    }, 2000);
});