import React from "react";
import Link from "next/link";
import ButtonGeneric from "@/app/_components/common/buttons/ButtonGeneric";
import StatusPage from "@/app/_components/common/StatusPage";
import {buildPageMetadata, pageSeo} from "@/app/_utilities/metadata";
import {getSectionPath, isSectionEnabled} from "@/app/_utilities/siteSections";
import type {SectionId} from "@/app/_models/siteConfig";
import {siteConfig} from "@/site.config";

export const metadata = buildPageMetadata(pageSeo.notFound);

const QUICK_LINKS: {section: SectionId; label: string}[] = [
    {section: "projects", label: "Projects"},
    {section: "experience", label: "Experience"},
    {section: "contact", label: "Contact"},
];

const QUICK_LINK_CLASS =
    "inline-flex items-center min-h-[44px] text-sm font-medium text-muted hover:text-primary underline underline-offset-4";

/** Quick links to enabled sections only. */
const getQuickLinks = (): {label: string; path: string}[] =>
    QUICK_LINKS.flatMap(({section, label}) => {
        const path = getSectionPath(section);
        return isSectionEnabled(section) && path ? [{label, path}] : [];
    });

/** Shown for unknown URLs and for sections switched off in src/site.config.ts. */
const NotFound: React.FC = () => {
    const {heading, message, backToHome} = siteConfig.copy.notFound;
    const quickLinks = getQuickLinks();

    return (
        <StatusPage>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-primary">{heading}</h1>
            <p className="text-base leading-relaxed text-muted mb-2">
                {message}
            </p>
            <ButtonGeneric text={backToHome} url="/" isPrimary={true}/>
            {quickLinks.length > 0 && (
                <nav aria-label="Quick links" className="mt-4 flex flex-wrap justify-center gap-x-5 gap-y-1">
                    {quickLinks.map(({label, path}) => (
                        <Link key={path} href={path} className={QUICK_LINK_CLASS}>
                            {label}
                        </Link>
                    ))}
                </nav>
            )}
        </StatusPage>
    );
};

export default NotFound;
