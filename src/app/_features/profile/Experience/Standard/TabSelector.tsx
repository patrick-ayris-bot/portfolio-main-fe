"use client";

import React, {useId, useState} from "react";
import {IJobInfo} from "@/app/_models/user";
import TabSelectorButtons from "./TabSelectorButtons";
import TabSelectorBody from "./TabSelectorBody";

interface ITabSelectorProps {
    jobExperience: IJobInfo[];
    /**
     * Durations resolved on the server, keyed by job id. Resolved here as a fallback when not
     * provided (for example in isolation), which is safe for closed ranges.
     */
    durations?: Record<string, string | null>;
}

export const TabSelector: React.FC<ITabSelectorProps> = ({jobExperience, durations}) => {
    const [displayedCompany, setDisplayedCompany] = useState<IJobInfo>(jobExperience[0]);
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
                duration={durations?.[displayedCompany.id]}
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
