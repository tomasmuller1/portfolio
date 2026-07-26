// Anima las barras de habilidades cuando entran en pantalla.
const bars = document.querySelectorAll(".bar-fill");

bars.forEach((bar) => {
  bar.dataset.target = bar.style.width;
  bar.style.width = "0";
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.width = entry.target.dataset.target;
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.3 }
);

bars.forEach((bar) => observer.observe(bar));
