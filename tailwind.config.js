// tailwind.config.js
module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',      // aman untuk semua folder di src
    './src/components/**/*.{js,jsx}',
    './src/layouts/**/*.{js,jsx}',
    './src/pages/**/*.{js,jsx}',
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
