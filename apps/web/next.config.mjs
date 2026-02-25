/** @type {import('next').NextConfig} */
const nextConfig = {
    transpilePackages: ["@repo/ui", "@repo/api", "@repo/database"],
    eslint: { ignoreDuringBuilds: true },
    typescript: { ignoreBuildErrors: true }
};
export default nextConfig;
