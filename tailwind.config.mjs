/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // 近未来・テック感のある Slate & Cyan パレット
        darkBg: '#0b0f19', // 深い宇宙のようなSlate
        accentCyan: '#00f0ff', // ビビッドなCyanネオン
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        outfit: ['Outfit', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
