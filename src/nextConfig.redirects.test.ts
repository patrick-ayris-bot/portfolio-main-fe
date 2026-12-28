import nextConfig from "../next.config.js";

interface IRedirect {
    source: string;
    destination: string;
    permanent?: boolean;
}

const readRedirects = async (): Promise<IRedirect[]> => {
    const redirects = nextConfig.redirects as () => Promise<IRedirect[]>;
    return redirects();
};

describe("next.config redirects", () => {
    it("Given_TheNextConfig_When_RedirectsAreRead_Then_EachLowercaseRouteMapsToItsCanonicalRoute", async () => {
        const redirects = await readRedirects();

        expect(redirects.map(({source, destination}) => [source, destination])).toEqual([
            ["/aboutme", "/AboutMe"],
            ["/experience", "/Experience"],
            ["/projects", "/Projects"],
            ["/contact", "/Contact"],
            ["/articles", "/Articles"],
            ["/styleguide", "/StyleGuide"],
            ["/projects/:slug", "/Projects/:slug"],
        ]);
    });

    it("Given_TheNextConfig_When_RedirectsAreRead_Then_EveryRedirectIsPermanent", async () => {
        const redirects = await readRedirects();

        expect(redirects.every(({permanent}) => permanent === true)).toBe(true);
    });

    it("Given_TheNextConfig_When_Read_Then_CaseSensitiveRoutesAreOnSoCanonicalRoutesDoNotLoop", () => {
        expect(nextConfig.experimental?.caseSensitiveRoutes).toBe(true);
    });
});
