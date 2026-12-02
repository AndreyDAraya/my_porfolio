/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      colors: {
        sapphire: {
          deep: "#0B193D",
          DEFAULT: "#13285A",
          mid: "#1A3470",
          light: "#26468F",
        },
        pearl: {
          DEFAULT: "#ECE6DC",
          muted: "#C8C2B8",
          dim: "#9CA7C4",
        },
        ember: {
          DEFAULT: "#FF5A12",
          light: "#FF7D42",
          dark: "#D94607",
        },
      },
      fontFamily: {
        sans: [
          "Plus Jakarta Sans Variable",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "sans-serif",
        ],
        mono: [
          "JetBrains Mono Variable",
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "Monaco",
          "Consolas",
          "monospace",
        ],
        serif: ["Newsreader Variable", "Georgia", "Times New Roman", "serif"],
      },
    },
  },
  plugins: [],
};
