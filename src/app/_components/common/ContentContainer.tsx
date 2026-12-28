import React from "react";
import BasicSectionHeader from "./headers/BasicSectionHeader";

interface IProfileSectionProps {
    id: string;
    title?: string;
    subTitle?: string;
    children: React.ReactNode;
}

export const ContentContainer: React.FC<IProfileSectionProps> = ({
    id,
    title,
    subTitle,
    children,
}) => {
    const styles = {
        // When a PageNextLink ends the section, drop the bottom padding so the link's own mb-10 sets the gap above the footer line.
        container:
            "w-full max-w-5xl mx-auto pt-8 pb-8 sm:pt-12 sm:pb-12 flex flex-col " +
            "has-[[data-page-next-link]]:pb-0 sm:has-[[data-page-next-link]]:pb-0",
    };

    return (
        <section id={id} className={styles.container}>
            {title && <BasicSectionHeader headerTitle={title} subHeaderTitle={subTitle}/>}

            {children}
        </section>
    );
};

export default ContentContainer;
