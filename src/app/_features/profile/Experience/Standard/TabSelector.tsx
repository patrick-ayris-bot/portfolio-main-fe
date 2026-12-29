"use client";

import React, {useId, useState} from "react";
import {IJobInfo} from "@/app/_models/user";
import TabSelectorButtons from "./TabSelectorButtons";
import TabSelectorBody from "./TabSelectorBody";
import {useCurrentDurations} from "./useCurrentDurations";

interface ITabSelectorProps {
    jobExperience: IJobInfo[];
    /**
     * Durations resolved on the server, keyed by job id. Used for the first render; after mount
     * they are recalculated with the current date so "Present" roles stay current.
     */
    durations?: Record<string, string | null>;
}

export const TabSelector: React.FC<ITabSelectorProps> = ({jobExperience, durations}) => {
    const [displayedCompany, setDisplayedCompany] = useState<IJobInfo>(jobExperience[0]);
    const currentDurations = useCurrentDurations(jobExperience, durations);
    const idPrefix = "experience" + useId().replace(/:/g, "");

    const openExperience = (id: string) => {
        const company = jobExperience.find((comp) => comp.id === id);
        if (!company) return;
        setDisplayedCompany(company);
    };

    const activeIndex = Math.max(0, jobExperience.findIndex((job) => job.id === displayedCompany.id));
    const showRoleAt = (index: number) => {
        setDisplayedCompany(jobExperience[index]);
    };

    return (
        <div id="ExperienceTabs" className="flex flex-col md:flex-row gap-6 w-full min-w-0">
            <TabSelectorButtons
                jobExperience={jobExperience}
                openExperience={openExperience}
                companyInBodyId={displayedCompany.id}
                idPrefix={idPrefix}
            />
            <TabSelectorBody
                displayedCompany={displayedCompany}
                duration={currentDurations?.[displayedCompany.id]}
                idPrefix={idPrefix}
                hasPrevious={activeIndex > 0}
                hasNext={activeIndex < jobExperience.length - 1}
                onPrevious={() => showRoleAt(activeIndex - 1)}
                onNext={() => showRoleAt(activeIndex + 1)}
            />
        </div>
    );
};

export default TabSelector;
