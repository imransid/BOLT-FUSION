/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Updated colour palette inspired by the Bolt Fusion logo.  Primary is a
        // bright blue taken from the logo text, secondary is the orange from
        // the lightning bolt, and accent is the green from the tagline.  Dark
        // and light are used for backgrounds and cards.
        'primary': '#007BBF',       // Bright blue for highlights and buttons
        'secondary': '#F7931E',     // Orange for accents (lightning bolt)
        'accent': '#5CBF73',        // Green accent for tags and highlights
        'dark': '#03172E',          // Very dark background for hero and footer
        'light': '#F5F7FA'          // Light background for cards and containers
      },
    },
  },
  plugins: [],
};
