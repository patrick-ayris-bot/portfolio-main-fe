import React from "react";
import {IJobInfo} from "@/app/_models/user";
import TabSelectorBodyHeader from "@/app/_features/profile/Experience/Standard/TabSelectorBodyHeader";
import TabSelectorBodySummary from "@/app/_features/profile/Experience/Standard/TabSelectorBodySummary";
import RoleImpactCallout from "./RoleImpactCallout";
import RoleStackTags from "./RoleStackTags";
import RoleNavigation from "./RoleNavigation";
import {panelElementId, tabElementId} from "./experienceTabIds";

interface ITabSelectorBodyProps {
    displayedCompany: IJobInfo;
    /** Duration resolved on the server for the displayed role. */
    duration?: string | null;
    idPrefix?: string;
    hasPrevious?: boolean;
    hasNext?: boolean;
    onPrevious?: () => void;
    onNext?: () => void;
}

export const TabSelectorBody: React.FC<ITabSelectorBodyProps> = ({
    displayedCompany,
    duration,
    idPrefix = "experience",
    hasPrevious = false,
    hasNext = false,
    onPrevious,
    onNext,
}) => {
    return (
        <div
            role="tabpanel"
            id={panelElementId(idPrefix, displayedCompany.id)}
            aria-labelledby={tabElementId(idPrefix, displayedCompany.id)}
            tabIndex={0}
            className="flex-1 min-w-0 text-primary md:border-l md:border-border/25 md:pl-6 md:min-h-[340px] flex flex-col justify-between"
        >
            <div>
                <TabSelectorBodyHeader displayedCompany={displayedCompany} duration={duration}/>
                <RoleImpactCallout impact={displayedCompany.impact}/>
                <TabSelectorBodySummary displayedCompany={displayedCompany}/>
                <RoleStackTags stack={displayedCompany.stack}/>
            </div>
            <RoleNavigation
                hasPrevious={hasPrevious}
                hasNext={hasNext}
                onPrevious={onPrevious}
                onNext={onNext}
            />
        </div>
    );
};

export default TabSelectorBody;
