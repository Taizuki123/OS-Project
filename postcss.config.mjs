/** @type {import('postcss-load-config').Config} */
const config = {
  plugins: {
    // This connects the new Tailwind to Next.js
    '@tailwindcss/postcss': {},
  },
};

export default config;