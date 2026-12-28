import React from "react";
import {render, screen} from "@testing-library/react";
import AboutActions from "./AboutActions";
import {siteConfig} from "@/site.config";

jest.mock("@/site.config", () => {
    const {siteConfig: actual} = jest.requireActual("@/site.config");
    return {
        siteConfig: {
            ...actual,
            sections: {...actual.sections},
            copy: {...actual.copy},
            navigation: actual.navigation.map((item: object) => ({...item})),
        },
    };
});

describe("AboutActions", () => {
    beforeEach(() => {
        const defaults = jest.requireActual("@/site.config").siteConfig;
        Object.assign(siteConfig.sections, defaults.sections);
    });

    it("Given_DefaultConfig_When_Rendered_Then_ResumeLinkIsPrimary", () => {
        render(<AboutActions/>);

        expect(screen.getByText("Download Resume")).toHaveAttribute("data-variant", "primary");
    });

    it("Given_DefaultConfig_When_Rendered_Then_ContactLinkIsSecondary", () => {
        render(<AboutActions/>);

        expect(screen.getByText("Contact")).toHaveAttribute("data-variant", "secondary");
    });

    it("Given_DefaultConfig_When_Rendered_Then_ExactlyOnePrimaryActionIsShown", () => {
        const {container} = render(<AboutActions/>);

        expect(container.querySelectorAll("[data-variant='primary']")).toHaveLength(1);
    });

    it("Given_DefaultConfig_When_Rendered_Then_TheSeeExperienceLinkIsNotInTheActionRow", () => {
        render(<AboutActions/>);

        expect(screen.queryByRole("link", {name: /See experience/})).not.toBeInTheDocument();
    });

    it("Given_DefaultConfig_When_Rendered_Then_RowStacksUntilSmallScreensAndHasTopDivider", () => {
        const {container} = render(<AboutActions/>);

        expect(container.firstElementChild).toHaveClass(
            "flex-col", "sm:flex-row", "sm:items-center", "gap-3", "pt-4", "border-t", "border-border/25",
        );
    });

    it("Given_DefaultConfig_When_Rendered_Then_ActionsFollowResumeContactOrder", () => {
        render(<AboutActions/>);

        expect(screen.getAllByRole("link").map((link) => link.textContent?.trim())).toEqual([
            "Download Resume",
            "Contact",
        ]);
    });

    it("Given_ContactDisabled_When_Rendered_Then_ContactLinkIsOmitted", () => {
        siteConfig.sections.contact = false;

        render(<AboutActions/>);

        expect(screen.queryByText("Contact")).not.toBeInTheDocument();
    });

    it("Given_ContactDisabled_When_Rendered_Then_OnlyTheResumeLinkRemains", () => {
        siteConfig.sections.contact = false;

        render(<AboutActions/>);

        expect(screen.getAllByRole("link")).toHaveLength(1);
    });
});
