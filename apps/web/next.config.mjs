/** @type {import('next').NextConfig} */
const nextConfig = {
    // transpilePackages removed to prevent SWC parser from failing on node-native undici code
    eslint: { ignoreDuringBuilds: true },
    typescript: { ignoreBuildErrors: true }
};
export default nextConfig;
