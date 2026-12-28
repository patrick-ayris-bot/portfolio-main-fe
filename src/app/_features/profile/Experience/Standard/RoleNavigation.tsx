import React from "react";
import {siteConfig} from "@/site.config";

interface IRoleNavigationProps {
    hasPrevious: boolean;
    hasNext: boolean;
    onPrevious?: () => void;
    onNext?: () => void;
}

const NAV_BUTTON =
    "min-h-[44px] inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-primary transition-colors " +
    "disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:text-muted";

/** Bottom "Previous role" / "Next role" controls. Disabled at the ends of the timeline. */
export const RoleNavigation: React.FC<IRoleNavigationProps> = ({hasPrevious, hasNext, onPrevious, onNext}) => (
    <div className="border-t border-border/25 pt-4 mt-6 flex items-center justify-between gap-3">
        <button type="button" className={NAV_BUTTON} onClick={onPrevious} disabled={!hasPrevious}>
            <span aria-hidden="true">←</span> {siteConfig.copy.previousRole}
        </button>
        <button type="button" className={NAV_BUTTON} onClick={onNext} disabled={!hasNext}>
            {siteConfig.copy.nextRole} <span aria-hidden="true">→</span>
        </button>
    </div>
);

export default RoleNavigation;
