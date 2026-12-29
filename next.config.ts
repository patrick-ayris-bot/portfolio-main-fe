import type {NextConfig} from "next";
import {siteConfig} from "./src/site.config";

/** The URL old /Resume.pdf links used before the resume moved to public/persona/ (#412). */
const LEGACY_RESUME_PATH = "/Resume.pdf";

const nextConfig: NextConfig = {
    // The proxy normalizes trailing slashes itself, so a lowercase alias with a trailing slash
    // ("/aboutme/") reaches its canonical route in one 308 instead of two (#401).
    skipTrailingSlashRedirect: true,

    // Keep the old /Resume.pdf link working with a permanent redirect (308) to the configured
    // resume file, so renaming the resume in siteConfig.resume.path keeps old links working (#412).
    async redirects() {
        if (siteConfig.resume.path === LEGACY_RESUME_PATH) {
            return [];
        }
        return [
            {
                source: LEGACY_RESUME_PATH,
                destination: siteConfig.resume.path,
                permanent: true,
            },
        ];
    },
};

export default nextConfig;
