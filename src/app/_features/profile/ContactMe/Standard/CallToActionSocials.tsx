import React from "react";
import Link from "next/link";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {IContactInfo} from "@/app/_models/user";
import {faEnvelope} from "@fortawesome/free-solid-svg-icons";

interface ICallToActionSocialsProps {
    contactInfo: IContactInfo;
}

const NEW_TAB_HINT = "(opens in a new tab)";
const REPLY_TIME_CAPTION = "Replies in 24h";

/** The email as a mailto: link, or null when the email is blank so no bare "mailto:" is emitted. */
const ContactEmailLink: React.FC<{email: string}> = ({email}) => {
    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
        return null;
    }

    return (
        <li className="flex flex-col items-start">
            <a
                href={`mailto:${trimmedEmail}`}
                className="min-h-[44px] inline-flex items-center gap-3 text-primary hover:underline break-all"
            >
                <FontAwesomeIcon icon={faEnvelope} size="lg" aria-hidden="true"/>
                <span>{trimmedEmail}</span>
            </a>
            {/* The spacer matches the lg envelope width (1.25em of the text-base link) and the same gap-3,
                so the caption lines up with the email text at every size. */}
            <p className="flex items-center gap-3 text-xs text-muted">
                <span aria-hidden="true" className="inline-block w-[1.5625rem] shrink-0"/>
                <span>{REPLY_TIME_CAPTION}</span>
            </p>
        </li>
    );
};

export const CallToActionSocials: React.FC<ICallToActionSocialsProps> = ({
    contactInfo,
}) => {
    return (
        <div className="w-full">
            <ul className="flex flex-col gap-1 text-base text-left text-primary">
                <ContactEmailLink email={contactInfo.email}/>
                {contactInfo.socials.map((social) => (
                    <li key={social.id}>
                        <Link
                            href={social.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-3 min-h-[44px] py-1 text-primary hover:underline"
                        >
                            <FontAwesomeIcon icon={social.icon} aria-hidden="true"/>
                            <span>{social.name}</span>
                            <span className="sr-only">{NEW_TAB_HINT}</span>
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default CallToActionSocials;
