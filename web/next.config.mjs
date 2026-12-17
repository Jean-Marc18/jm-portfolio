/** @type {import('next').NextConfig} */
const nextConfig = {
  // La transition de page en carrousel passe par les View Transitions (spec 0002).
  experimental: {
    viewTransition: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "image.thum.io",
      },
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
    ],
  },
};

export default nextConfig;
