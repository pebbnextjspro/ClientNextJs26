/** @type {import('next').NextConfig} */
const nextConfig = {
  allowedDevOrigins: ['192.168.70.97','192.168.1.106'],
  /* config options here */
  images: {
    dangerouslyAllowLocalIP: process.env.NODE_ENV === "development",
    remotePatterns: [
      {
        protocol: "http",
        hostname: 'localhost',
        port: "4000",
        pathname: "/uploads/**",
      },
    ],
  },
  experimental: {
    agentFeedback: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;