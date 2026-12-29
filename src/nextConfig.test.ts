import nextConfig from "../next.config.js";

describe("next.config", () => {
    it("Given_TheNextConfig_When_Read_Then_NoRedirectsAreConfiguredSoVercelCannotLoopCanonicalRoutes", () => {
        expect(nextConfig).not.toHaveProperty("redirects");
    });

    it("Given_TheNextConfig_When_Read_Then_CaseSensitiveRoutesIsNotSet", () => {
        expect(nextConfig.experimental?.caseSensitiveRoutes).toBeUndefined();
    });

    it("Given_TheNextConfig_When_Read_Then_TrailingSlashRedirectsAreLeftToTheProxy", () => {
        expect(nextConfig.skipTrailingSlashRedirect).toBe(true);
    });
});
