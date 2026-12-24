/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        // Uploads get a unique timestamped name, so an optimized copy never goes stale.
        minimumCacheTTL: 60 * 60 * 24 * 31,
        // Only this site's own Supabase project, so nobody else's files reach the optimizer.
        remotePatterns: [
            {
                protocol: 'https',
                hostname: new URL(process.env.NEXT_PUBLIC_SUPABASE_URL).hostname,
                pathname: '/storage/v1/object/public/**',
            },
        ],
    },
};

module.exports = nextConfig;
