import Lenis from "@studio-freight/lenis";

const lenis = new Lenis({
  duration: 1.4,       // cuánto tarda en alcanzar la posición objetivo
//   easing: (t) => t < 0.5 ? 2*t*t : -1+(4-2*t)*t, // easing más suave
  easing: (t) => 1 - Math.pow(1 - t, 3), // easing lineal
  smooth: true,         // activa el smooth scroll
  direction: "vertical",
  gestureOrientation: "vertical", // importante para touch
  wheelMultiplier: 1, // controla la velocidad del scroll con la rueda
  infinite: false,
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}

requestAnimationFrame(raf);
