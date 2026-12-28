import React from "react";
import {render, screen} from "@testing-library/react";
import ContentContainer from "./ContentContainer";

describe("ContentContainer", () => {
    it("Given_ATitle_When_Rendered_Then_TheTitleIsShownAsAHeading", () => {
        render(<ContentContainer title="Help" id="Test_id"><p>Test</p></ContentContainer>);

        expect(screen.getByRole("heading", {level: 1, name: "Help"})).toBeInTheDocument();
    });

    it("Given_Children_When_Rendered_Then_TheChildrenAreShown", () => {
        render(<ContentContainer title="Help" id="Test_id"><p>Test</p></ContentContainer>);

        expect(screen.getByText("Test")).toBeInTheDocument();
    });

    it("Given_AnId_When_Rendered_Then_TheSectionHasThatId", () => {
        const {container} = render(<ContentContainer id="Test_id"><p>Test</p></ContentContainer>);

        expect(container.querySelector("section")).toHaveAttribute("id", "Test_id");
    });

    it("Given_NoTitle_When_Rendered_Then_NoHeadingIsShown", () => {
        render(<ContentContainer id="Test_id"><p>Test</p></ContentContainer>);

        expect(screen.queryByRole("heading")).not.toBeInTheDocument();
    });
});

describe("ContentContainer bottom spacing with PageNextLink (#402)", () => {
    it.each(["has-[[data-page-next-link]]:pb-0", "sm:has-[[data-page-next-link]]:pb-0"])(
        "Given_TheDefaultContainer_When_Rendered_Then_TheSectionHasClass_%s",
        (containerClass) => {
            const {container} = render(<ContentContainer id="Test_id"><p>Test</p></ContentContainer>);

            expect(container.querySelector("section")).toHaveClass(containerClass);
        },
    );

    it.each(["pt-8", "pb-8", "sm:pt-12", "sm:pb-12"])(
        "Given_TheDefaultContainer_When_Rendered_Then_TheSectionKeepsClass_%s",
        (containerClass) => {
            const {container} = render(<ContentContainer id="Test_id"><p>Test</p></ContentContainer>);

            expect(container.querySelector("section")).toHaveClass(containerClass);
        },
    );
});
