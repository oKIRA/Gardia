/** @type {import('next').NextConfig} */
const nextConfig = {
  // Exportação estática para Firebase Hosting
  output: 'export',
  trailingSlash: false,

  reactStrictMode: true,
  swcMinify: true,
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },

  // Pasta de saída padrão já é "out" para output: 'export'
  // Firebase Hosting aponta para essa pasta no firebase.json
};

module.exports = nextConfig;
