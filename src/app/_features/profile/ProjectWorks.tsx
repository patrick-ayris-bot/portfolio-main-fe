import React from "react";
import {IUserData} from "@/app/_models/user";
import ContentContainer from "@/app/_components/common/ContentContainer";
import FeaturedProject from "./FeaturedProject/FeaturedProject";
import OtherProjects from "./OtherProjects/OtherProjects";

interface IFeaturedProjectProps {
    userData: IUserData;
    /** Rendered after the Projects content, inside the same max-width wrapper. */
    children?: React.ReactNode;
}

const SELECTED_PROJECTS_SUBTITLE = "Selected projects";
const FINISHED_AND_PIPELINE_SUBTITLE = "Finished and Pipeline projects";

/** "Selected projects" unless pipeline projects exist. The content model has no pipeline list yet. */
export const getProjectsSubtitle = (pipelineProjects: readonly unknown[] = []): string =>
    pipelineProjects.length > 0 ? FINISHED_AND_PIPELINE_SUBTITLE : SELECTED_PROJECTS_SUBTITLE;

export const ProjectWorks: React.FC<IFeaturedProjectProps> = ({userData, children}) => {
    return (
        <ContentContainer id={"WorkSection"} title={"Projects"} subTitle={getProjectsSubtitle()}>
            <FeaturedProject projectWorks={userData.projects}/>
            <OtherProjects projectWorks={userData.subprojects}/>
            {children}
        </ContentContainer>
    );
};

export default ProjectWorks;
