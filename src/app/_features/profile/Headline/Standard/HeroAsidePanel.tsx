import React from "react";
import Image from "next/image";
import {getGlanceRows, type HeroAside} from "@/app/_features/profile/Headline/heroAside";

interface IHeroAsideProps {
    aside: HeroAside;
}

const DEFAULT_GLANCE_HEADING = "At a glance";

const CARD_CLASS =
    "bg-surface border border-border/25 shadow-sm dark:shadow-none dark:ring-1 dark:ring-white/5 rounded-lg p-5";

const GlanceCard: React.FC<{heading?: string; rows: {label: string; value: string}[]}> = ({heading, rows}) => (
    <div className={CARD_CLASS}>
        <h2 className="text-xs font-semibold uppercase tracking-wide text-muted mb-3">
            {heading?.trim() || DEFAULT_GLANCE_HEADING}
        </h2>
        <dl className="flex flex-col gap-3">
            {rows.map((row) => (
                <div key={row.label} className="flex flex-col">
                    <dt className="text-xs text-muted">{row.label}</dt>
                    <dd className="text-sm font-medium text-primary">{row.value}</dd>
                </div>
            ))}
        </dl>
    </div>
);

/** Right-half hero content: an "At a glance" card or a 4:5 portrait. */
export const HeroAsidePanel: React.FC<IHeroAsideProps> = ({aside}) => {
    if (aside.kind === "glance") {
        return <GlanceCard heading={aside.heading} rows={getGlanceRows(aside.rows)}/>;
    }

    return (
        <div className="relative aspect-[4/5] w-full max-w-[260px] mx-auto lg:ml-auto lg:mr-0 rounded-lg overflow-hidden">
            <Image
                className="object-cover object-top"
                src={aside.image}
                alt={aside.alt}
                fill
                sizes="260px"
            />
        </div>
    );
};

export default HeroAsidePanel;
