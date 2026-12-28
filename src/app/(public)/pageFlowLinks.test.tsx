import React from "react";
import {render, screen} from "@testing-library/react";
import ExperiencePage from "./Experience/page";
import ProjectsPage from "./Projects/page";
import AboutMePage from "./AboutMe/page";
import ContactPage from "./Contact/page";
import {siteConfig} from "@/site.config";

describe("Page-flow PageNextLink", () => {
    const original = {...siteConfig.sections};

    afterEach(() => {
        Object.assign(siteConfig.sections, original);
    });

    it("Given_TheExperiencePage_When_Rendered_Then_TheNextProjectsLinkIsInsideTheExperienceSection", () => {
        const {container} = render(<ExperiencePage/>);

        expect(container.querySelector("#ExperienceSection nav[aria-label='Next page']")).toBeInTheDocument();
    });

    it("Given_TheProjectsPage_When_Rendered_Then_TheNextContactLinkIsInsideTheProjectsSection", () => {
        const {container} = render(<ProjectsPage/>);

        expect(container.querySelector("#WorkSection nav[aria-label='Next page']")).toBeInTheDocument();
    });

    it("Given_TheExperiencePage_When_Rendered_Then_TheNextProjectsLinkIsShown", () => {
        render(<ExperiencePage/>);

        expect(screen.getByRole("link", {name: /Next: Projects/})).toHaveAttribute("href", "/Projects");
    });

    it("Given_TheExperiencePageWithProjectsDisabled_When_Rendered_Then_TheNextProjectsLinkIsOmitted", () => {
        siteConfig.sections.projects = false;
        render(<ExperiencePage/>);

        expect(screen.queryByRole("link", {name: /Next: Projects/})).not.toBeInTheDocument();
    });

    it("Given_TheProjectsPage_When_Rendered_Then_TheNextContactLinkIsShown", () => {
        render(<ProjectsPage/>);

        expect(screen.getByRole("link", {name: /Next: Contact/})).toHaveAttribute("href", "/Contact");
    });

    it("Given_TheProjectsPageWithContactDisabled_When_Rendered_Then_TheNextContactLinkIsOmitted", () => {
        siteConfig.sections.contact = false;
        render(<ProjectsPage/>);

        expect(screen.queryByRole("link", {name: /Next: Contact/})).not.toBeInTheDocument();
    });

    it("Given_TheAboutPage_When_Rendered_Then_TheNextExperienceLinkIsShown", () => {
        render(<AboutMePage/>);

        expect(screen.getByRole("link", {name: /Next: Experience/})).toHaveAttribute("href", "/Experience");
    });

    it("Given_TheAboutPage_When_Rendered_Then_TheNextExperienceLinkIsInsideTheAboutSection", () => {
        const {container} = render(<AboutMePage/>);

        expect(container.querySelector("#AboutMeSection nav[aria-label='Next page']")).toBeInTheDocument();
    });

    it("Given_TheAboutPageWithExperienceDisabled_When_Rendered_Then_TheNextExperienceLinkIsOmitted", () => {
        siteConfig.sections.experience = false;
        render(<AboutMePage/>);

        expect(screen.queryByRole("link", {name: /Next: Experience/})).not.toBeInTheDocument();
    });

    it("Given_TheAboutPage_When_Rendered_Then_TheSeeExperienceLinkIsRemoved", () => {
        render(<AboutMePage/>);

        expect(screen.queryByRole("link", {name: /See experience/})).not.toBeInTheDocument();
    });

    it("Given_TheContactPage_When_Rendered_Then_NoNextPageStripIsAdded", () => {
        render(<ContactPage/>);

        expect(screen.queryByRole("navigation", {name: "Next page"})).not.toBeInTheDocument();
    });
});
