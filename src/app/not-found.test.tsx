import React from "react";
import {render, screen} from "@testing-library/react";
import NotFound from "./not-found";
import {siteConfig} from "@/site.config";

describe("NotFound", () => {
    it("Given_TheNotFoundPage_When_Rendered_Then_TheNotFoundCodeIsShown", () => {
        render(<NotFound/>);

        expect(screen.getByRole("heading", {level: 1})).toHaveTextContent("404");
    });

    it("Given_TheNotFoundPage_When_Rendered_Then_TheMessageIsShown", () => {
        render(<NotFound/>);

        expect(screen.getByText("This page doesn't exist or has moved.")).toBeInTheDocument();
    });

    it("Given_TheNotFoundPage_When_Rendered_Then_TheSiteLogoIsShown", () => {
        render(<NotFound/>);

        expect(screen.getByAltText(siteConfig.site.logo.alt)).toBeInTheDocument();
    });

    it("Given_TheNotFoundPage_When_Rendered_Then_TheHomeLinkPointsToHome", () => {
        render(<NotFound/>);

        expect(screen.getByRole("link", {name: "Back to home"})).toHaveAttribute("href", "/");
    });

    it("Given_TheNotFoundPage_When_Rendered_Then_ItIsInsideAMainLandmark", () => {
        render(<NotFound/>);

        expect(screen.getByRole("main")).toContainElement(screen.getByRole("heading", {level: 1}));
    });
});

describe("NotFound quick links", () => {
    const original = {...siteConfig.sections};

    afterEach(() => {
        Object.assign(siteConfig.sections, original);
    });

    it("Given_AllSectionsEnabled_When_Rendered_Then_TheProjectsQuickLinkIsShown", () => {
        render(<NotFound/>);

        expect(screen.getByRole("link", {name: "Projects"})).toHaveAttribute("href", "/Projects");
    });

    it("Given_AllSectionsEnabled_When_Rendered_Then_TheExperienceQuickLinkIsShown", () => {
        render(<NotFound/>);

        expect(screen.getByRole("link", {name: "Experience"})).toHaveAttribute("href", "/Experience");
    });

    it("Given_AllSectionsEnabled_When_Rendered_Then_TheContactQuickLinkIsShown", () => {
        render(<NotFound/>);

        expect(screen.getByRole("link", {name: "Contact"})).toHaveAttribute("href", "/Contact");
    });

    it("Given_ProjectsDisabled_When_Rendered_Then_TheProjectsQuickLinkIsOmitted", () => {
        siteConfig.sections.projects = false;
        render(<NotFound/>);

        expect(screen.queryByRole("link", {name: "Projects"})).not.toBeInTheDocument();
    });

    it("Given_EveryQuickLinkSectionDisabled_When_Rendered_Then_TheQuickLinksNavIsOmitted", () => {
        siteConfig.sections.projects = false;
        siteConfig.sections.experience = false;
        siteConfig.sections.contact = false;
        render(<NotFound/>);

        expect(screen.queryByRole("navigation", {name: "Quick links"})).not.toBeInTheDocument();
    });

    it("Given_TheNotFoundPage_When_Rendered_Then_BackToHomeIsTheOnlyPrimaryButton", () => {
        const {container} = render(<NotFound/>);

        expect(container.querySelectorAll("[data-variant='primary']")).toHaveLength(1);
    });
});

