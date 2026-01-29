/** @type {import('postcss-load-config').Config} */
const config = {
  plugins: {
    '@tailwindcss/postcss': {}, // <--- TU BYŁA ZMIANA (dodano cudzysłów i małpę)
    autoprefixer: {},
  },
};

export default config;