gsap.registerPlugin(ScrollTrigger);

gsap.from(".hero-text h1", {
    y: 100,
    opacity: 0,
    duration: 1.5,
    ease: "power4.out"
});

gsap.utils.toArray(".section").forEach(section => {
    gsap.from(section, {
        scrollTrigger: {
            trigger: section,
            start: "top 80%"
        },
        opacity: 0,
        y: 100,
        duration: 1.2,
        ease: "power3.out"
    });
});