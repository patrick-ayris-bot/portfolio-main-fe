import React from "react";
import {ISocialInfo} from "@/app/_models/user";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import Link from "next/link";

interface ISocialMediaIconsProps {
    socialMedia: ISocialInfo[];
}

const getSocialLabel = (name: string): string =>
    `${name.trim() || "Social media profile"} (opens in a new tab)`;

export const SocialMediaIcons: React.FC<ISocialMediaIconsProps> = ({socialMedia}) => {
    return (
        <div className="flex items-center gap-2">
            {socialMedia.map((item) => (
                <Link
                    key={item.id}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={getSocialLabel(item.name)}
                    className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-md text-primary hover:bg-surface transition-colors"
                >
                    <FontAwesomeIcon icon={item.icon} aria-hidden="true"/>
                </Link>
            ))}
        </div>
    );
};

export default SocialMediaIcons;
