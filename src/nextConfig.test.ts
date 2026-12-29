import nextConfig from "../next.config";
import {siteConfig} from "./site.config";

describe("next.config", () => {
    // Only exact, case-specific sources are safe here: Vercel's edge matches redirect sources
    // case-insensitively, which would loop the canonical PascalCase routes (#400).
    const loadRedirects = async () => (nextConfig.redirects ? nextConfig.redirects() : []);

    it("Given_TheNextConfig_When_RedirectsAreRead_Then_OnlyTheLegacyResumeRedirectIsConfigured", async () => {
        const redirects = await loadRedirects();

        expect(redirects.map((redirect) => redirect.source)).toEqual(["/Resume.pdf"]);
    });

    it("Given_TheLegacyResumeRedirect_When_Read_Then_ItPointsAtTheConfiguredResumePath", async () => {
        const [redirect] = await loadRedirects();

        expect(redirect.destination).toBe(siteConfig.resume.path);
    });

    it("Given_TheLegacyResumeRedirect_When_Read_Then_ItIsPermanent", async () => {
        const [redirect] = await loadRedirects();

        expect(redirect.permanent).toBe(true);
    });

    it("Given_TheNextConfig_When_Read_Then_CaseSensitiveRoutesIsNotSet", () => {
        expect(nextConfig.experimental?.caseSensitiveRoutes).toBeUndefined();
    });

    it("Given_TheNextConfig_When_Read_Then_TrailingSlashRedirectsAreLeftToTheProxy", () => {
        expect(nextConfig.skipTrailingSlashRedirect).toBe(true);
    });
});
