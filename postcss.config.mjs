/** @type {import('postcss-load-config').Config} */
const config = {
  plugins: {
    '@tailwindcss/postcss': {}, // Yeni paket adını buraya yazdık
    autoprefixer: {},
  },
};

export default config;