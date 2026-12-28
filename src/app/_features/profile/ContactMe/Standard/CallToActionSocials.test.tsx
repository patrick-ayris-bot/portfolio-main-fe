import React from "react";
import {render, screen} from "@testing-library/react";
import CallToActionSocials from "./CallToActionSocials";
import {faGithub, faLinkedin} from "@fortawesome/free-brands-svg-icons";
import type {IContactInfo} from "@/app/_models/user";

const contactInfo: IContactInfo = {
    email: "someone@example.test",
    contactBrief: "Brief",
    socials: [
        {id: "1", name: "GitHub", url: "https://github.com/example", icon: faGithub},
        {id: "2", name: "LinkedIn", url: "https://linkedin.com/in/example", icon: faLinkedin},
    ],
};

describe("CallToActionSocials", () => {
    it("Given_AnEmail_When_Rendered_Then_TheReplyTimeCaptionIsShown", () => {
        render(<CallToActionSocials contactInfo={contactInfo}/>);

        expect(screen.getByText("Replies in 24h")).toBeInTheDocument();
    });

    it("Given_AnEmailAndTwoSocials_When_Rendered_Then_ThreeLinksAreShown", () => {
        render(<CallToActionSocials contactInfo={contactInfo}/>);

        expect(screen.getAllByRole("link")).toHaveLength(3);
    });

    it("Given_ASocial_When_Rendered_Then_TheLinkUsesItsUrl", () => {
        render(<CallToActionSocials contactInfo={contactInfo}/>);

        expect(screen.getByRole("link", {name: /GitHub/})).toHaveAttribute("href", "https://github.com/example");
    });
});

const blankEmail: IContactInfo = {...contactInfo, email: "   "};

describe("CallToActionSocials email link", () => {
    it("Given_AnEmail_When_Rendered_Then_TheEmailIsAMailtoLink", () => {
        render(<CallToActionSocials contactInfo={contactInfo}/>);

        expect(screen.getByRole("link", {name: /someone@example\.test/})).toHaveAttribute("href", "mailto:someone@example.test");
    });

    it("Given_AnEmailWithSurroundingSpaces_When_Rendered_Then_TheMailtoUsesTheTrimmedEmail", () => {
        render(<CallToActionSocials contactInfo={{...contactInfo, email: "  someone@example.test "}}/>);

        expect(screen.getByRole("link", {name: /someone@example\.test/})).toHaveAttribute("href", "mailto:someone@example.test");
    });

    it("Given_ABlankEmail_When_Rendered_Then_NoMailtoLinkIsShown", () => {
        render(<CallToActionSocials contactInfo={blankEmail}/>);

        expect(screen.queryByRole("link", {name: /@/})).not.toBeInTheDocument();
    });

    it("Given_ABlankEmail_When_Rendered_Then_TheReplyTimeCaptionIsOmitted", () => {
        render(<CallToActionSocials contactInfo={blankEmail}/>);

        expect(screen.queryByText("Replies in 24h")).not.toBeInTheDocument();
    });

    it("Given_ABlankEmail_When_Rendered_Then_NoBareMailtoHrefExists", () => {
        const {container} = render(<CallToActionSocials contactInfo={blankEmail}/>);

        expect(container.querySelector('a[href^="mailto:"]')).toBeNull();
    });

    it("Given_AnEmail_When_Rendered_Then_TheLinkHasA44pxMinimumHeight", () => {
        render(<CallToActionSocials contactInfo={contactInfo}/>);

        expect(screen.getByRole("link", {name: /someone@example\.test/})).toHaveClass("min-h-[44px]");
    });
});

describe("CallToActionSocials outbound links", () => {
    it("Given_ASocial_When_Rendered_Then_TheLinkOpensInANewTab", () => {
        render(<CallToActionSocials contactInfo={contactInfo}/>);

        expect(screen.getByRole("link", {name: /GitHub/})).toHaveAttribute("target", "_blank");
    });

    it("Given_ASocial_When_Rendered_Then_TheLinkUsesNoopenerNoreferrer", () => {
        render(<CallToActionSocials contactInfo={contactInfo}/>);

        expect(screen.getByRole("link", {name: /GitHub/})).toHaveAttribute("rel", "noopener noreferrer");
    });

    it("Given_ASocial_When_Rendered_Then_TheNameAnnouncesTheNewTab", () => {
        render(<CallToActionSocials contactInfo={contactInfo}/>);

        expect(screen.getByRole("link", {name: "GitHub (opens in a new tab)"})).toBeInTheDocument();
    });
});


describe("CallToActionSocials reply caption alignment", () => {
    it("Given_AnEmail_When_Rendered_Then_TheCaptionHasASpacerMatchingTheEnvelopeWidth", () => {
        render(<CallToActionSocials contactInfo={contactInfo}/>);

        expect(screen.getByText("Replies in 24h").parentElement?.querySelector("[aria-hidden='true']"))
            .toHaveClass("w-[1.5625rem]");
    });

    it("Given_AnEmail_When_Rendered_Then_TheCaptionRowUsesTheSameGapAsTheEmailLink", () => {
        render(<CallToActionSocials contactInfo={contactInfo}/>);

        expect(screen.getByText("Replies in 24h").parentElement).toHaveClass("gap-3");
    });
});
