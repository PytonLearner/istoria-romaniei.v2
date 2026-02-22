import gsap from "gsap";

export function initAnimations() {
  gsap.from("h1", {
    y: 100,
    opacity: 0,
    duration: 1.5,
    ease: "power4.out"
  });

  gsap.from("p", {
    y: 50,
    opacity: 0,
    delay: 0.5,
    duration: 1.2
  });
}