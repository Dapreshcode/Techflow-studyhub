/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "ijgkahpcqfivfiaejuhb.supabase.co",
      },
    ],
  },
};

export default nextConfig;