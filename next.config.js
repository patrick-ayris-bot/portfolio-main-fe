/** Lowercase paths that redirect (HTTP 308) to the canonical PascalCase routes. */
const canonicalRoutes = [
    ["/aboutme", "/AboutMe"],
    ["/experience", "/Experience"],
    ["/projects", "/Projects"],
    ["/contact", "/Contact"],
    ["/articles", "/Articles"],
    ["/styleguide", "/StyleGuide"],
];

/** @type {import('next').NextConfig} */
const nextConfig = {
    // Redirect sources match case-insensitively by default, which would send "/AboutMe"
    // to itself in a loop. Case-sensitive matching keeps each redirect to a single hop.
    experimental: {caseSensitiveRoutes: true},
    async redirects() {
        return [
            ...canonicalRoutes.map(([source, destination]) => ({source, destination, permanent: true})),
            {source: "/projects/:slug", destination: "/Projects/:slug", permanent: true},
        ];
    },
};

module.exports = nextConfig;
