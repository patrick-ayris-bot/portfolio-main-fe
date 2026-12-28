import React from "react";
import {render, screen} from "@testing-library/react";
import NextPageLink from "./NextPageLink";
import {siteConfig} from "@/site.config";

describe("NextPageLink", () => {
    const originalProjects = siteConfig.sections.projects;

    afterEach(() => {
        siteConfig.sections.projects = originalProjects;
    });

    it("Given_AnEnabledSection_When_Rendered_Then_TheLinkPointsToThatSection", () => {
        render(<NextPageLink section="projects" label="Next: Projects"/>);

        expect(screen.getByRole("link", {name: /Next: Projects/})).toHaveAttribute("href", "/Projects");
    });

    it("Given_AnEnabledSection_When_Rendered_Then_TheArrowIsHiddenFromScreenReaders", () => {
        const {container} = render(<NextPageLink section="projects" label="Next: Projects"/>);

        expect(container.querySelector("[aria-hidden='true']")).toHaveTextContent("→");
    });

    it("Given_AnEnabledSection_When_Rendered_Then_TheLinkHasA44pxMinimumHeight", () => {
        render(<NextPageLink section="projects" label="Next: Projects"/>);

        expect(screen.getByRole("link", {name: /Next: Projects/})).toHaveClass("min-h-[44px]");
    });

    it("Given_ADisabledSection_When_Rendered_Then_NothingIsShown", () => {
        siteConfig.sections.projects = false;
        const {container} = render(<NextPageLink section="projects" label="Next: Projects"/>);

        expect(container).toBeEmptyDOMElement();
    });

    it("Given_ASectionWithoutANavigationPath_When_Rendered_Then_NothingIsShown", () => {
        const {container} = render(<NextPageLink section="styleGuide" label="Next: Style guide"/>);

        expect(container).toBeEmptyDOMElement();
    });
});

describe("NextPageLink design fixes", () => {
    it("Given_AnEnabledSection_When_Rendered_Then_TheStripHasNoTopBorder", () => {
        render(<NextPageLink section="projects" label="Next: Projects"/>);

        expect(screen.getByRole("navigation", {name: "Next page"})).not.toHaveClass("border-t");
    });

    it("Given_AnEnabledSection_When_Rendered_Then_TheLinkHasAGapBeforeTheArrow", () => {
        render(<NextPageLink section="projects" label="Next: Projects"/>);

        expect(screen.getByRole("link", {name: /Next: Projects/})).toHaveClass("gap-1");
    });
});
