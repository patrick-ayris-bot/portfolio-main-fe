import React from "react";
import {IJobInfo} from "@/app/_models/user";
import ContentContainer from "@/app/_components/common/ContentContainer";
import {siteConfig} from "@/site.config";
import TabSelector from "./Experience/Standard/TabSelector";
import {resolveDurations} from "./Experience/experienceUtils";

interface IExperienceProps {
    jobExperience: IJobInfo[];
    /** Clock used for the first render of "Present" durations. Defaults to the build/request time. */
    now?: Date;
    /** Rendered after the Experience content, inside the same max-width wrapper. */
    children?: React.ReactNode;
}

export const Experience: React.FC<IExperienceProps> = ({jobExperience, now = new Date(), children}) => {
    const summary = siteConfig.copy.experienceSummary?.trim() || undefined;

    return (
        <ContentContainer id={"ExperienceSection"} title={"Experience"} subTitle={summary}>
            <div className="w-full bg-surface border border-border/25 shadow-sm dark:shadow-none dark:ring-1 dark:ring-white/5 rounded-lg p-4 sm:p-6">
                <TabSelector jobExperience={jobExperience} durations={resolveDurations(jobExperience, now)}/>
            </div>
            {children}
        </ContentContainer>
    );
};

export default Experience;
