console.log("IstoriaRomaniei.ro initialized");

// =========================
// INTERSECTION OBSERVER SAFE
// =========================

const elementsToAnimate = document.querySelectorAll(
  ".image-block img, .timeline-item"
);

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, {
  threshold: 0.2
});

elementsToAnimate.forEach(el => observer.observe(el));