import React from "react";
import {render, screen} from "@testing-library/react";
import SocialMediaIcons from "./SocialMediaIcons";
import {faGithub, faLinkedin} from "@fortawesome/free-brands-svg-icons";
import type {ISocialInfo} from "@/app/_models/user";

const socials: ISocialInfo[] = [
    {id: "gh", name: "GitHub", url: "https://github.com/example", icon: faGithub},
    {id: "li", name: "LinkedIn", url: "https://linkedin.com/in/example", icon: faLinkedin},
];

describe("SocialMediaIcons", () => {
    it("Given_SocialMediaList_When_Rendered_Then_RendersAccessibleLinkForEachItem", () => {
        render(<SocialMediaIcons socialMedia={socials}/>);

        expect(screen.getByRole("link", {name: "GitHub (opens in a new tab)"})).toHaveAttribute("href", "https://github.com/example");
    });

    it("Given_SocialMediaList_When_Rendered_Then_RendersSecondSocialLink", () => {
        render(<SocialMediaIcons socialMedia={socials}/>);

        expect(screen.getByRole("link", {name: "LinkedIn (opens in a new tab)"})).toHaveAttribute("href", "https://linkedin.com/in/example");
    });

    it("Given_EmptySocialMediaList_When_Rendered_Then_RendersNoLinks", () => {
        render(<SocialMediaIcons socialMedia={[]}/>);

        expect(screen.queryAllByRole("link")).toHaveLength(0);
    });
});

describe("SocialMediaIcons outbound links", () => {
    it("Given_ASocialIcon_When_Rendered_Then_TheLinkOpensInANewTab", () => {
        render(<SocialMediaIcons socialMedia={socials}/>);

        expect(screen.getByRole("link", {name: "GitHub (opens in a new tab)"})).toHaveAttribute("target", "_blank");
    });

    it("Given_ASocialIcon_When_Rendered_Then_TheLinkUsesNoopenerNoreferrer", () => {
        render(<SocialMediaIcons socialMedia={socials}/>);

        expect(screen.getByRole("link", {name: "GitHub (opens in a new tab)"})).toHaveAttribute("rel", "noopener noreferrer");
    });
});

