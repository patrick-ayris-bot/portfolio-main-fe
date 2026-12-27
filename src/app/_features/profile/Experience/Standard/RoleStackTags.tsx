import React from "react";

interface IRoleStackTagsProps {
    stack?: string[];
}

/** Optional role-specific stack pills. Renders nothing when no non-blank tags exist. */
export const RoleStackTags: React.FC<IRoleStackTagsProps> = ({stack}) => {
    const tags = (stack ?? []).map((tag) => tag.trim()).filter(Boolean);
    if (tags.length === 0) {
        return null;
    }
    return (
        <ul aria-label="Stack" className="mt-4 flex flex-wrap gap-2">
            {tags.map((tag) => (
                <li
                    key={tag}
                    className="rounded-full not-italic border border-border/25 bg-page text-primary px-3 py-1 text-xs"
                >
                    {tag}
                </li>
            ))}
        </ul>
    );
};

export default RoleStackTags;
