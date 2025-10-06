if (typeof window !== "undefined") {
  document.addEventListener("DOMContentLoaded", () => {
    const elements = document.querySelectorAll(".esconder");

    elements.forEach((el) => {
      const threshold = parseFloat(el.dataset.threshold) || 0.3; // valor por defecto
      const observer = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("show");
              // obs.unobserve(entry.target); // descomenta si quieres que se ejecute solo una vez
            }
            // } else {
            //   entry.target.classList.remove("show");
            // }
          });
        },
        { threshold }
      );
      observer.observe(el);
    });
  });
}
