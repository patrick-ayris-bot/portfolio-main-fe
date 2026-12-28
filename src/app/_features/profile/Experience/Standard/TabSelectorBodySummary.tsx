import React from "react";
import {IJobInfo} from "@/app/_models/user";

interface ITabSelectorSummaryProps {
    displayedCompany: IJobInfo;
}

export const TabSelectorBodySummary: React.FC<ITabSelectorSummaryProps> = ({
    displayedCompany,
}) => {
    if (displayedCompany.BulletPoints.length === 0) {
        return null;
    }
    return (
        <div className="mt-4 pt-4 text-base leading-relaxed w-full border-t border-border/25 text-primary">
            <ul className="space-y-3">
                {displayedCompany.BulletPoints.map((item, idx) => (
                    <li
                        key={idx}
                        className="relative pl-5 before:content-[''] before:absolute before:left-0 before:top-[0.625em] before:w-1.5 before:h-1.5 before:rounded-full before:bg-accent"
                    >
                        {item}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default TabSelectorBodySummary;
