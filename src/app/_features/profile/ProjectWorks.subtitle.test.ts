import {getProjectsSubtitle} from "./ProjectWorks";

describe("getProjectsSubtitle", () => {
    it("Given_NoPipelineProjects_When_Resolved_Then_ReturnsSelectedProjects", () => {
        expect(getProjectsSubtitle()).toBe("Selected projects");
    });

    it("Given_PipelineProjects_When_Resolved_Then_ReturnsTheFinishedAndPipelineSubtitle", () => {
        expect(getProjectsSubtitle([{id: "pipeline-1"}])).toBe("Finished and Pipeline projects");
    });
});
