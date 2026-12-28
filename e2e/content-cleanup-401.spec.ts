import {expect, test} from "@playwright/test";

const SAMPLE_AUTHORS = ["Jordan Alvarez", "Priya Nair", "Marcus Bennett"];
const PROFILE_URL = "https://github.com/reichertc2";

test.describe("Content cleanup (#401) testimonials", () => {
    test("the home page does not render the Testimonials section", async ({page}) => {
        await page.goto("/", {waitUntil: "networkidle"});

        await expect(page.locator("section#Testimonials")).toHaveCount(0);
    });

    test("the home page does not show the Testimonials heading", async ({page}) => {
        await page.goto("/", {waitUntil: "networkidle"});

        await expect(page.getByRole("heading", {name: "Testimonials"})).toHaveCount(0);
    });

    for (const author of SAMPLE_AUTHORS) {
        test("the home page does not show the sample testimonial from " + author, async ({page}) => {
            await page.goto("/", {waitUntil: "networkidle"});

            await expect(page.getByText(author)).toHaveCount(0);
        });
    }
});

test.describe("Content cleanup (#401) project code links", () => {
    test("the featured Personal Fintech App has no link to the bare GitHub profile", async ({page}) => {
        await page.goto("/Projects", {waitUntil: "networkidle"});

        await expect(page.locator('main a[href="' + PROFILE_URL + '"]')).toHaveCount(0);
    });

    test("the featured Personal Fintech App still links to its case study", async ({page}) => {
        await page.goto("/Projects", {waitUntil: "networkidle"});

        await expect(page.getByRole("link", {name: "Read case study for Personal Fintech App"})).toHaveAttribute(
            "href",
            "/Projects/personal-fintech-app",
        );
    });

    test("the Stick Figure Adventure card has no Code link", async ({page}) => {
        await page.goto("/Projects", {waitUntil: "networkidle"});
        const card = page.locator("article").filter({has: page.getByRole("heading", {name: "Stick Figure Adventure"})});

        await expect(card.locator('a[target="_blank"]')).toHaveCount(0);
    });

    test("the Stick Figure Adventure card still shows its case study and details controls", async ({page}) => {
        await page.goto("/Projects", {waitUntil: "networkidle"});
        const card = page.locator("article").filter({has: page.getByRole("heading", {name: "Stick Figure Adventure"})});

        await expect(card.getByRole("link", {name: "Read case study for Stick Figure Adventure"})).toBeVisible();
    });

    for (const slug of ["personal-fintech-app", "stick-figure-adventure"]) {
        test("the " + slug + " case study has no View Code link", async ({page}) => {
            await page.goto("/Projects/" + slug, {waitUntil: "networkidle"});

            await expect(page.getByRole("link", {name: /View Code/})).toHaveCount(0);
        });

        test("the " + slug + " case study has no link to the bare GitHub profile", async ({page}) => {
            await page.goto("/Projects/" + slug, {waitUntil: "networkidle"});

            await expect(page.locator('main a[href="' + PROFILE_URL + '"]')).toHaveCount(0);
        });
    }

    test("the Speed Typing App card keeps its repository links", async ({page}) => {
        await page.goto("/Projects", {waitUntil: "networkidle"});

        await expect(page.locator('main a[href="https://github.com/940s/speed_typing"]')).not.toHaveCount(0);
    });
});

test.describe("Content cleanup (#401) copy", () => {
    test("the Contact brief has no extra 'for'", async ({page}) => {
        await page.goto("/Contact", {waitUntil: "networkidle"});

        await expect(
            page.getByText("For collaborators, recruiters, and anyone with a serious project or question."),
        ).toBeVisible();
    });

    test("the Contact brief does not contain the old 'and for anyone' wording", async ({page}) => {
        await page.goto("/Contact", {waitUntil: "networkidle"});

        await expect(page.getByText("and for anyone")).toHaveCount(0);
    });

    test("the CodeFellows Experience entry uses the spaced dash date format", async ({page}) => {
        await page.goto("/Experience", {waitUntil: "networkidle"});
        await page.getByRole("tab", {name: /CodeFellows/}).click();

        await expect(page.getByRole("tabpanel").getByText("July 2021 - February 2022")).toBeVisible();
    });
});

test.describe("Content cleanup (#401) trailing slashes", () => {
    const singleHopRedirects = [
        {from: "/aboutme/", to: "/AboutMe"},
        {from: "/experience/", to: "/Experience"},
        {from: "/projects/", to: "/Projects"},
        {from: "/contact/", to: "/Contact"},
        {from: "/projects/can-of-books/", to: "/Projects/can-of-books"},
        {from: "/AboutMe/", to: "/AboutMe"},
        {from: "/Experience/", to: "/Experience"},
        {from: "/Projects/personal-fintech-app/", to: "/Projects/personal-fintech-app"},
        {from: "/does-not-exist/", to: "/does-not-exist"},
    ] as const;

    for (const redirect of singleHopRedirects) {
        test(redirect.from + " answers with a single permanent redirect to " + redirect.to, async ({request}) => {
            const response = await request.get(redirect.from, {maxRedirects: 0});

            expect([response.status(), new URL(response.headers()["location"], "http://127.0.0.1").pathname])
                .toEqual([308, redirect.to]);
        });
    }

    test("a lowercase alias with a trailing slash keeps its query string in the redirect", async ({request}) => {
        const response = await request.get("/aboutme/?utm_source=resume", {maxRedirects: 0});

        expect(response.headers()["location"]).toMatch(/\/AboutMe\?utm_source=resume$/);
    });

    test("a lowercase alias with a trailing slash reaches the canonical route in one hop", async ({request}) => {
        const response = await request.get("/aboutme/", {maxRedirects: 0});
        const next = await request.get(new URL(response.headers()["location"], "http://127.0.0.1").pathname, {maxRedirects: 0});

        expect(next.status()).toBe(200);
    });

    test("the root path with a query string is not redirected", async ({request}) => {
        const response = await request.get("/?utm_source=resume", {maxRedirects: 0});

        expect(response.status()).toBe(200);
    });

    test("static assets are still served", async ({request}) => {
        const response = await request.get("/Resume.pdf");

        expect(response.status()).toBe(200);
    });
});
