/** @type {import('next').NextConfig} */
const nextConfig = {
    // The proxy normalizes trailing slashes itself, so a lowercase alias with a trailing slash
    // ("/aboutme/") reaches its canonical route in one 308 instead of two (#401).
    skipTrailingSlashRedirect: true,
};

module.exports = nextConfig;
