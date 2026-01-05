import type {NextConfig} from "next";

const nextConfig: NextConfig = {
    cacheComponents: true,
    reactCompiler: true,
    images: {
        remotePatterns: [
            {
                hostname: "images.unsplash.com",
                protocol: "https",
                port: ""
            },
            {
                hostname: "colorful-porpoise-250.convex.cloud",
                protocol: "https",
                port: ""
            }],
    },
};

export default nextConfig;
