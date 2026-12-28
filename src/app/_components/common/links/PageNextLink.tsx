import React from "react";
import Link from "next/link";
import type {SectionId} from "@/app/_models/siteConfig";
import {getSectionPath, isSectionEnabled} from "@/app/_utilities/siteSections";

interface IPageNextLinkProps {
    /** Section the link points to. Nothing is rendered when that section is switched off. */
    section: SectionId;
    /** Link text without the arrow, for example "Next: Projects". */
    label: string;
}

const LINK_CLASS =
    "inline-flex items-center gap-1 min-h-[44px] text-sm font-medium text-muted hover:text-primary underline underline-offset-4";

/**
 * Shared "Next: <Page> →" link for About, Experience and Projects.
 * Render it as the last child of the page's ContentContainer so it lines up with the content edge.
 * Spacing is fixed: mt-10 below the content, and mb-10 above the footer line (the container drops its
 * own bottom padding while the link is shown, via its data-page-next-link marker).
 */
export const PageNextLink: React.FC<IPageNextLinkProps> = ({section, label}) => {
    const path = getSectionPath(section);
    if (!isSectionEnabled(section) || !path) {
        return null;
    }

    return (
        <nav aria-label="Next page" data-page-next-link="" className="mt-10 mb-10 flex justify-end">
            <Link href={path} className={LINK_CLASS}>
                {label} <span aria-hidden="true">→</span>
            </Link>
        </nav>
    );
};

export default PageNextLink;
