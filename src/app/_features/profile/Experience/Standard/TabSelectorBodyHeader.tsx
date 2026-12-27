import Link from "next/link";
import React from "react";
import {IJobInfo} from "@/app/_models/user";
import CompanyMonogram from "./CompanyMonogram";

interface ITabSelectorBodyHeaderProps {
    displayedCompany: IJobInfo;
    /** Duration resolved on the server. Omitted when null. */
    duration?: string | null;
}

/** Company name as a link (underlined name only), or plain text when no URL is set. */
const CompanyLink: React.FC<{company: IJobInfo}> = ({company}) => {
    const url = company.CompanyURL?.trim();
    if (!url) {
        return <span>{company.CompanyName}</span>;
    }
    return (
        <Link
            className="text-primary hover:text-muted transition-colors"
            href={url}
            rel="noopener noreferrer"
        >
            <span className="underline underline-offset-4">{company.CompanyName}</span>
            <span aria-hidden="true"> ↗</span>
        </Link>
    );
};

export const TabSelectorBodyHeader: React.FC<ITabSelectorBodyHeaderProps> = ({
    displayedCompany,
    duration,
}) => {
    const tenure = displayedCompany.Tenure?.trim() ?? "";
    const durationText = duration?.trim() ?? "";

    return (
        <div className="flex items-start gap-3">
            <CompanyMonogram companyName={displayedCompany.CompanyName} logo={displayedCompany.logo}/>
            <div className="flex flex-col gap-1 min-w-0">
                <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                    <h2 className="text-lg sm:text-xl font-semibold text-primary">
                        {displayedCompany.Position}
                    </h2>
                    <span className="text-base font-medium">
                        <span className="text-muted">at</span>{" "}<CompanyLink company={displayedCompany}/>
                    </span>
                </div>
                {(tenure || durationText) && (
                    <p className="text-sm text-muted tabular-nums">
                        {tenure}
                        {durationText && (
                            <>
                                {tenure && " "}
                                {/* Keep the separator and duration together so they wrap as one piece. */}
                                <span className="whitespace-nowrap" data-testid="role-duration">
                                    {tenure ? `· ${durationText}` : durationText}
                                </span>
                            </>
                        )}
                    </p>
                )}
            </div>
        </div>
    );
};

export default TabSelectorBodyHeader;
