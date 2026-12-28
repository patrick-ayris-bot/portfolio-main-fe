import React from "react";
import {siteConfig} from "@/site.config";

interface IRoleImpactCalloutProps {
    impact?: string;
}

/** Optional highlighted impact callout. Renders nothing when impact is unset or blank. */
export const RoleImpactCallout: React.FC<IRoleImpactCalloutProps> = ({impact}) => {
    const text = impact?.trim();
    if (!text) {
        return null;
    }
    return (
        <div className="mt-4 bg-page border border-border/25 border-l-2 border-l-accent rounded-md px-4 py-3 text-sm text-primary">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted mb-1">{siteConfig.copy.impact}</p>
            <p>{text}</p>
        </div>
    );
};

export default RoleImpactCallout;
