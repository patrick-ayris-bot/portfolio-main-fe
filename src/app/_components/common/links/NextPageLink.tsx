import React from "react";
import Link from "next/link";
import type {SectionId} from "@/app/_models/siteConfig";
import {getSectionPath, isSectionEnabled} from "@/app/_utilities/siteSections";

interface INextPageLinkProps {
    /** Section the link points to. The strip is omitted when that section is switched off. */
    section: SectionId;
    /** Link text without the arrow, for example "Next: Projects". */
    label: string;
}

const LINK_CLASS =
    "inline-flex items-center min-h-[44px] text-sm font-medium text-muted hover:text-primary underline underline-offset-4";

/** Page-flow strip below the page content, linking to the next section in the site flow. */
export const NextPageLink: React.FC<INextPageLinkProps> = ({section, label}) => {
    const path = getSectionPath(section);
    if (!isSectionEnabled(section) || !path) {
        return null;
    }

    return (
        <nav aria-label="Next page" className="mt-10 pt-5 border-t border-border/25 flex justify-end">
            <Link href={path} className={LINK_CLASS}>
                {label} <span aria-hidden="true">→</span>
            </Link>
        </nav>
    );
};

export default NextPageLink;
