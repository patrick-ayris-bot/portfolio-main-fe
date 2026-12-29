import {expect, test} from "@playwright/test";

const STYLE_GUIDE = "/StyleGuide";

test.describe("Style guide page (switched off for the live site, #401)", () => {
    test("Style guide (/StyleGuide) returns HTTP 404", async ({page}) => {
        const response = await page.goto(STYLE_GUIDE, {waitUntil: "networkidle"});

        expect(response?.status()).toBe(404);
    });

    test("Style guide (/StyleGuide) shows the custom not-found page", async ({page}) => {
        await page.goto(STYLE_GUIDE, {waitUntil: "networkidle"});

        await expect(page.getByRole("heading", {level: 1, name: "404"})).toBeVisible();
    });

    test("Style guide (/StyleGuide) does not render the Style Guide heading", async ({page}) => {
        await page.goto(STYLE_GUIDE, {waitUntil: "networkidle"});

        await expect(page.getByRole("heading", {level: 1, name: "Style Guide"})).toHaveCount(0);
    });

    test("Style guide (/StyleGuide) is not listed in /sitemap.xml", async ({request}) => {
        const response = await request.get("/sitemap.xml");

        expect(await response.text()).not.toContain("/StyleGuide</loc>");
    });

    test("Style guide (/StyleGuide) is not linked from the header navigation", async ({page}) => {
        await page.goto("/", {waitUntil: "networkidle"});

        await expect(page.locator('header a[href="/StyleGuide"]')).toHaveCount(0);
    });

    test("Style guide (/StyleGuide) is not linked from the footer", async ({page}) => {
        await page.goto("/", {waitUntil: "networkidle"});

        await expect(page.locator('footer a[href="/StyleGuide"]')).toHaveCount(0);
    });

    test("/styleguide redirects once to /StyleGuide", async ({request}) => {
        const response = await request.get("/styleguide", {maxRedirects: 0});

        expect([response.status(), new URL(response.headers()["location"], "http://127.0.0.1").pathname])
            .toEqual([308, STYLE_GUIDE]);
    });

    test("/styleguide ends on HTTP 404 because the Style Guide section is switched off", async ({request}) => {
        const response = await request.get("/styleguide");

        expect(response.status()).toBe(404);
    });
});
