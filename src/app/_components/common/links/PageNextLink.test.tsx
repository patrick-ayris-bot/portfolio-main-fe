import React from "react";
import {render, screen} from "@testing-library/react";
import PageNextLink from "./PageNextLink";
import {siteConfig} from "@/site.config";

describe("PageNextLink", () => {
    const originalProjects = siteConfig.sections.projects;

    afterEach(() => {
        siteConfig.sections.projects = originalProjects;
    });

    it("Given_AnEnabledSection_When_Rendered_Then_TheLinkPointsToThatSection", () => {
        render(<PageNextLink section="projects" label="Next: Projects"/>);

        expect(screen.getByRole("link", {name: /Next: Projects/})).toHaveAttribute("href", "/Projects");
    });

    it("Given_AnEnabledSection_When_Rendered_Then_TheArrowIsHiddenFromScreenReaders", () => {
        const {container} = render(<PageNextLink section="projects" label="Next: Projects"/>);

        expect(container.querySelector("[aria-hidden='true']")).toHaveTextContent("→");
    });

    it("Given_AnEnabledSection_When_Rendered_Then_TheLinkHasA44pxMinimumHeight", () => {
        render(<PageNextLink section="projects" label="Next: Projects"/>);

        expect(screen.getByRole("link", {name: /Next: Projects/})).toHaveClass("min-h-[44px]");
    });

    it("Given_ADisabledSection_When_Rendered_Then_NothingIsShown", () => {
        siteConfig.sections.projects = false;
        const {container} = render(<PageNextLink section="projects" label="Next: Projects"/>);

        expect(container).toBeEmptyDOMElement();
    });

    it("Given_ASectionWithoutANavigationPath_When_Rendered_Then_NothingIsShown", () => {
        const {container} = render(<PageNextLink section="styleGuide" label="Next: Style guide"/>);

        expect(container).toBeEmptyDOMElement();
    });
});

describe("PageNextLink shared placement (#402)", () => {
    it.each(["mt-10", "mb-10", "flex", "justify-end"])(
        "Given_AnEnabledSection_When_Rendered_Then_TheWrapperHasClass_%s",
        (wrapperClass) => {
            render(<PageNextLink section="projects" label="Next: Projects"/>);

            expect(screen.getByRole("navigation", {name: "Next page"})).toHaveClass(wrapperClass);
        },
    );

    it.each(["inline-flex", "items-center", "gap-1", "text-sm", "underline", "underline-offset-4"])(
        "Given_AnEnabledSection_When_Rendered_Then_TheLinkHasClass_%s",
        (linkClass) => {
            render(<PageNextLink section="projects" label="Next: Projects"/>);

            expect(screen.getByRole("link", {name: /Next: Projects/})).toHaveClass(linkClass);
        },
    );

    it("Given_AnEnabledSection_When_Rendered_Then_TheWrapperHasNoBorder", () => {
        render(<PageNextLink section="projects" label="Next: Projects"/>);

        expect(screen.getByRole("navigation", {name: "Next page"}).className).not.toMatch(/border/);
    });

    it("Given_AnEnabledSection_When_Rendered_Then_TheWrapperHasNoTopPadding", () => {
        render(<PageNextLink section="projects" label="Next: Projects"/>);

        expect(screen.getByRole("navigation", {name: "Next page"})).not.toHaveClass("pt-5");
    });

    it("Given_AnEnabledSection_When_Rendered_Then_TheWrapperCarriesThePageNextLinkMarker", () => {
        render(<PageNextLink section="projects" label="Next: Projects"/>);

        expect(screen.getByRole("navigation", {name: "Next page"})).toHaveAttribute("data-page-next-link");
    });

    it("Given_AnEnabledSection_When_Rendered_Then_TheLabelReadsNextPage", () => {
        render(<PageNextLink section="projects" label="Next: Projects"/>);

        expect(screen.getByRole("link", {name: /Next: Projects/})).toHaveTextContent("Next: Projects →");
    });
});
