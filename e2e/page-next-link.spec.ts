import {expect, test, type Page} from "@playwright/test";

const PAGES = [
    {route: "/AboutMe", section: "#AboutMeSection", label: "Next: Experience", href: "/Experience"},
    {route: "/Experience", section: "#ExperienceSection", label: "Next: Projects", href: "/Projects"},
    {route: "/Projects", section: "#WorkSection", label: "Next: Contact", href: "/Contact"},
] as const;
const WIDTHS = [375, 1440] as const;
const TOLERANCE_PX = 1;

interface IPlacement {
    rightInset: number;
    footerRightInset: number;
    gapAbove: number;
    gapBelow: number;
    linkClasses: string;
    navClasses: string;
    borderTopWidth: string;
}

/** Measures the next-page link against the content above it, the section edge and the footer line. */
const measurePlacement = (page: Page, section: string): Promise<IPlacement> =>
    page.evaluate((sectionSelector) => {
        const sectionEl = document.querySelector(sectionSelector) as HTMLElement;
        const nav = sectionEl.querySelector("nav[aria-label='Next page']") as HTMLElement;
        const link = nav.querySelector("a") as HTMLElement;
        const content = nav.previousElementSibling as HTMLElement;
        const footerLine = document.querySelector("footer .border-t") as HTMLElement;
        const linkBox = link.getBoundingClientRect();
        const sectionBox = sectionEl.getBoundingClientRect();
        return {
            rightInset: sectionBox.right - linkBox.right,
            footerRightInset: footerLine.getBoundingClientRect().right - linkBox.right,
            gapAbove: nav.getBoundingClientRect().top - content.getBoundingClientRect().bottom,
            gapBelow: footerLine.getBoundingClientRect().top - nav.getBoundingClientRect().bottom,
            linkClasses: link.className,
            navClasses: nav.className,
            borderTopWidth: getComputedStyle(nav).borderTopWidth,
        };
    }, section);

/**
 * Tall enough that every page scrolls, so the sticky footer (mt-auto) follows the content and the
 * gap below the link is the link's own mb-10 rather than leftover viewport space.
 */
const TALL_VIEWPORT_HEIGHT = 600;

const openPage = async (page: Page, route: string, width: number, height = TALL_VIEWPORT_HEIGHT) => {
    await page.setViewportSize({width, height});
    await page.goto(route, {waitUntil: "networkidle"});
};

test.describe("Shared PageNextLink placement (#402)", () => {
    for (const {route, section, label, href} of PAGES) {
        test(`${route} shows the "${label}" link pointing to ${href}`, async ({page}) => {
            await page.goto(route, {waitUntil: "networkidle"});

            expect(await page.locator(section).getByRole("link", {name: new RegExp(label)}).getAttribute("href"))
                .toBe(href);
        });
    }

    test("/AboutMe no longer shows the See experience link", async ({page}) => {
        await page.goto("/AboutMe", {waitUntil: "networkidle"});

        expect(await page.getByRole("link", {name: /See experience/}).count()).toBe(0);
    });

    test("/Contact has no next-page link", async ({page}) => {
        await page.goto("/Contact", {waitUntil: "networkidle"});

        expect(await page.getByRole("navigation", {name: "Next page"}).count()).toBe(0);
    });

    for (const width of WIDTHS) {
        test(`the next-page link is right-aligned with the content edge at ${width}px`, async ({page}) => {
            const insets: number[] = [];
            for (const {route, section} of PAGES) {
                await openPage(page, route, width);
                insets.push((await measurePlacement(page, section)).rightInset);
            }

            expect(insets.every((inset) => Math.abs(inset) <= TOLERANCE_PX)).toBe(true);
        });

        test(`the next-page link is right-aligned with the footer line at ${width}px`, async ({page}) => {
            const insets: number[] = [];
            for (const {route, section} of PAGES) {
                await openPage(page, route, width);
                insets.push((await measurePlacement(page, section)).footerRightInset);
            }

            expect(insets.every((inset) => Math.abs(inset) <= TOLERANCE_PX)).toBe(true);
        });

        test(`the next-page link sits 40px below the content on every page at ${width}px`, async ({page}) => {
            const gaps: number[] = [];
            for (const {route, section} of PAGES) {
                await openPage(page, route, width);
                gaps.push((await measurePlacement(page, section)).gapAbove);
            }

            expect(gaps.every((gap) => Math.abs(gap - 40) <= TOLERANCE_PX)).toBe(true);
        });

        test(`the next-page link sits 40px above the footer line on every page at ${width}px`, async ({page}) => {
            const gaps: number[] = [];
            for (const {route, section} of PAGES) {
                await openPage(page, route, width);
                gaps.push((await measurePlacement(page, section)).gapBelow);
            }

            expect(gaps.every((gap) => Math.abs(gap - 40) <= TOLERANCE_PX)).toBe(true);
        });

        test(`the next-page link keeps a 40px bottom margin on every page at ${width}px`, async ({page}) => {
            const margins: string[] = [];
            for (const {route, section} of PAGES) {
                await openPage(page, route, width, 900);
                margins.push(await page.locator(`${section} nav[aria-label='Next page']`)
                    .evaluate((nav) => getComputedStyle(nav).marginBottom));
            }

            expect(margins).toEqual(["40px", "40px", "40px"]);
        });

        test(`the next-page link uses the same classes on every page at ${width}px`, async ({page}) => {
            const styles = new Set<string>();
            for (const {route, section} of PAGES) {
                await openPage(page, route, width);
                const placement = await measurePlacement(page, section);
                styles.add(`${placement.navClasses}|${placement.linkClasses}|${placement.borderTopWidth}`);
            }

            expect(styles.size).toBe(1);
        });
    }
});
