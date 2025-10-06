import flowbite from "flowbite/plugin";
import tailwindAnimated from "tailwindcss-animated";
// animate.css no es un plugin de Tailwind, se importa con CSS normal (te muestro abajo)

export default {
  content: [
    "./src/**/*.{astro,html,js,jsx,ts,tsx,vue,svelte}",
    "./node_modules/flowbite/**/*.js",
  ],
  safelist: [
    { pattern: /animate-.*/ },
  ],
  theme: {
    extend: {
      fontFamily: {
        IBM: ['IBM Plex Mono', "monospace"],
        jetbrains: ['JetBrains Mono', 'monospace'],
        manrope: ["Manrope", "sans-serif"],
      },
      keyframes: {
        wiggle: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
      },
      animation: {
        wiggle: 'wiggle 0.5s ease-in-out infinite',
      },
    },
  },
  plugins: [
    tailwindAnimated,
    flowbite
  ],
};
