import Image from "next/image";
import React from "react";
import type {StaticImageData} from "next/image";
import {getCompanyInitials} from "../experienceUtils";

export type MonogramTone = "accent" | "neutral";

interface ICompanyMonogramProps {
    companyName: string;
    logo?: StaticImageData | string;
    /** "accent" for the panel header and the active tab; "neutral" for inactive rail rows. */
    tone?: MonogramTone;
}

const TONE_CLASSES: Record<MonogramTone, string> = {
    accent: "bg-accent text-on-accent",
    neutral: "bg-page border border-border/35 text-primary",
};

/** 32px circular company badge: the optional logo, or a monogram of the company initials. Decorative. */
export const CompanyMonogram: React.FC<ICompanyMonogramProps> = ({companyName, logo, tone = "accent"}) => {
    if (logo) {
        return (
            <Image
                src={logo}
                alt=""
                aria-hidden="true"
                width={32}
                height={32}
                className="h-8 w-8 shrink-0 rounded-full object-cover bg-page border border-border/25"
            />
        );
    }
    return (
        <span
            aria-hidden="true"
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${TONE_CLASSES[tone]}`}
        >
            {getCompanyInitials(companyName)}
        </span>
    );
};

export default CompanyMonogram;
