/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // /work held invented case studies (removed 2026-12-06 until real client results exist).
  async redirects() {
    return [{ source: '/work', destination: '/', permanent: false }];
  },
  // Hostinger Node hosting runs `next start`. No special config needed.
};

module.exports = nextConfig;
