import React from "react";
import ButtonGeneric from "@/app/_components/common/buttons/ButtonGeneric";
import {siteConfig} from "@/site.config";
import {getSectionPath, isSectionEnabled} from "@/app/_utilities/siteSections";

/** Band 5: full-width action row with one primary CTA (Download Resume). */
export const AboutActions: React.FC = () => {
    const contactPath = getSectionPath("contact");
    const showContact = isSectionEnabled("contact") && Boolean(contactPath);

    return (
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-4 border-t border-border/25 w-full">
            <ButtonGeneric
                text={siteConfig.copy.downloadResume}
                url={siteConfig.resume.path}
                isPrimary={true}
                download={siteConfig.resume.downloadName}
            />
            {showContact && contactPath && (
                <ButtonGeneric
                    text={siteConfig.copy.contactButton}
                    url={contactPath}
                    isPrimary={false}
                    download={false}
                />
            )}
        </div>
    );
};

export default AboutActions;
