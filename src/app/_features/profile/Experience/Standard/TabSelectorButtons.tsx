"use client";

import React, {useCallback, useEffect, useRef, useState} from "react";
import {IJobInfo} from "@/app/_models/user";
import CompanyMonogram from "./CompanyMonogram";
import {panelElementId, tabElementId} from "./experienceTabIds";

export type TabOrientation = "horizontal" | "vertical";

interface ITabSelectorButtonsProps {
    jobExperience: IJobInfo[];
    companyInBodyId: string;
    openExperience: (item: string) => void;
    /** Id prefix shared with the tab panel (`${idPrefix}-tab-${id}` / `${idPrefix}-panel-${id}`). */
    idPrefix?: string;
}

const DESKTOP_QUERY = "(min-width: 768px)";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

const matchesMedia = (query: string): boolean =>
    typeof window !== "undefined" && typeof window.matchMedia === "function" && window.matchMedia(query).matches;

/** Tracks whether the rail is vertical (md and up). Starts horizontal so server and client HTML match. */
const useIsDesktopRail = (): boolean => {
    const [isDesktop, setIsDesktop] = useState(false);

    useEffect(() => {
        if (typeof window.matchMedia !== "function") {
            return;
        }
        const media = window.matchMedia(DESKTOP_QUERY);
        const update = () => setIsDesktop(media.matches);
        update();
        media.addEventListener("change", update);
        return () => media.removeEventListener("change", update);
    }, []);

    return isDesktop;
};

/** Scrolls the active tab into view inside the mobile strip (instant when reduced motion is requested). */
export const scrollTabIntoView = (tab: HTMLElement | null | undefined): void => {
    tab?.scrollIntoView?.({
        inline: "nearest",
        block: "nearest",
        behavior: matchesMedia(REDUCED_MOTION_QUERY) ? "auto" : "smooth",
    });
};

/** True when a horizontal scroll strip is scrolled to (or does not extend past) its right end. */
export const isScrolledToEnd = (strip: Pick<HTMLElement, "scrollLeft" | "clientWidth" | "scrollWidth">): boolean =>
    strip.scrollLeft + strip.clientWidth >= strip.scrollWidth - 1;

/**
 * Tracks whether the mobile tab strip is at its right end, so the right-edge fade mask can be
 * turned off there and the last tab is never faded. Re-checks on scroll, resize, and content changes.
 */
const useStripAtEnd = (stripRef: React.RefObject<HTMLDivElement | null>, contentKey: string): boolean => {
    const [atEnd, setAtEnd] = useState(false);

    const update = useCallback(() => {
        const strip = stripRef.current;
        if (strip) {
            setAtEnd(isScrolledToEnd(strip));
        }
    }, [stripRef]);

    useEffect(() => {
        update();
        const strip = stripRef.current;
        strip?.addEventListener("scroll", update, {passive: true});
        window.addEventListener("resize", update);
        const observer = typeof ResizeObserver === "function" ? new ResizeObserver(update) : null;
        if (strip) {
            observer?.observe(strip);
        }
        return () => {
            strip?.removeEventListener("scroll", update);
            window.removeEventListener("resize", update);
            observer?.disconnect();
        };
    }, [stripRef, update, contentKey]);

    return atEnd;
};

/** Index the keyboard should move to, or null when the key is not a tab navigation key. */
export const getKeyboardTargetIndex = (
    key: string,
    currentIndex: number,
    count: number,
    orientation: TabOrientation,
): number | null => {
    const previousKey = orientation === "vertical" ? "ArrowUp" : "ArrowLeft";
    const nextKey = orientation === "vertical" ? "ArrowDown" : "ArrowRight";
    if (key === previousKey) {
        return (currentIndex - 1 + count) % count;
    }
    if (key === nextKey) {
        return (currentIndex + 1) % count;
    }
    if (key === "Home") {
        return 0;
    }
    if (key === "End") {
        return count - 1;
    }
    return null;
};

const TAB_BASE =
    "relative min-h-[44px] shrink-0 snap-start rounded-md border text-left transition-colors " +
    "inline-flex items-center gap-2 px-3 py-1.5 " +
    "md:w-full md:gap-3 md:pl-7 md:pr-3 md:py-2";

const MOBILE_SELECTED = "max-md:bg-accent max-md:text-on-accent max-md:border-accent";
const MOBILE_UNSELECTED = "max-md:bg-page max-md:border-border/50 max-md:text-primary";
const DESKTOP_SELECTED = "md:bg-page md:border-border/30 md:shadow-xs md:text-primary";
const DESKTOP_UNSELECTED = "md:bg-transparent md:border-transparent md:text-primary md:hover:bg-page/60";

/** Timeline node on the desktop rail: filled accent when active, hollow otherwise. */
const RailDot: React.FC<{selected: boolean}> = ({selected}) => (
    <span
        aria-hidden="true"
        data-testid="rail-dot"
        className={`hidden md:block absolute left-[1px] top-1/2 -translate-y-1/2 h-3 w-3 rounded-full ${
            selected ? "bg-accent ring-4 ring-accent/20" : "bg-page border-2 border-border/45"
        }`}
    />
);

export const TabSelectorButtons: React.FC<ITabSelectorButtonsProps> = ({
    jobExperience,
    openExperience,
    companyInBodyId,
    idPrefix = "experience",
}) => {
    const isDesktop = useIsDesktopRail();
    const orientation: TabOrientation = isDesktop ? "vertical" : "horizontal";
    const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
    const stripRef = useRef<HTMLDivElement | null>(null);
    const scrolledToEnd = useStripAtEnd(stripRef, companyInBodyId + ":" + jobExperience.length);
    // Also treat the strip as "at end" as soon as the last tab is active: the smooth scroll into
    // view has not finished yet, and the active tab must never sit under the fade.
    const lastJob = jobExperience[jobExperience.length - 1];
    const atEnd = scrolledToEnd || lastJob?.id === companyInBodyId;

    useEffect(() => {
        // Read the media query directly so the first client render (before the orientation
        // state updates) does not scroll the page on desktop.
        if (!matchesMedia(DESKTOP_QUERY)) {
            scrollTabIntoView(tabRefs.current[companyInBodyId]);
        }
    }, [companyInBodyId, isDesktop]);

    const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
        const target = getKeyboardTargetIndex(event.key, index, jobExperience.length, orientation);
        if (target === null) {
            return;
        }
        event.preventDefault();
        const job = jobExperience[target];
        openExperience(job.id);
        tabRefs.current[job.id]?.focus();
    };

    return (
        <div className="relative min-w-0 md:w-64 md:shrink-0">
            <div
                ref={stripRef}
                id="tab"
                data-at-end={atEnd ? "true" : "false"}
                role="tablist"
                aria-label="Companies"
                aria-orientation={orientation}
                className="relative flex flex-row overflow-x-auto md:overflow-visible md:flex-col gap-2 pb-2 md:pb-0 snap-x snap-mandatory md:snap-none [mask-image:linear-gradient(to_right,black_85%,transparent)] data-[at-end=true]:[mask-image:none] md:[mask-image:none]"
            >
                {/* Vertical rail line behind the node dots, from the first dot to the last (desktop only). */}
                <span
                    aria-hidden="true"
                    className="hidden md:block absolute left-[7px] top-5 bottom-5 w-px bg-border/30"
                />
                {jobExperience.map((comp, index) => {
                    const selected = companyInBodyId === comp.id;
                    return (
                        <button
                            key={comp.id}
                            ref={(node) => {
                                tabRefs.current[comp.id] = node;
                            }}
                            id={tabElementId(idPrefix, comp.id)}
                            type="button"
                            role="tab"
                            aria-selected={selected}
                            aria-controls={panelElementId(idPrefix, comp.id)}
                            tabIndex={selected ? 0 : -1}
                            onClick={() => openExperience(comp.id)}
                            onKeyDown={(event) => handleKeyDown(event, index)}
                            className={`${TAB_BASE} ${
                                selected
                                    ? `${MOBILE_SELECTED} ${DESKTOP_SELECTED}`
                                    : `${MOBILE_UNSELECTED} ${DESKTOP_UNSELECTED}`
                            }`}
                        >
                            <RailDot selected={selected}/>
                            <CompanyMonogram
                                companyName={comp.CompanyName}
                                logo={comp.logo}
                                tone={selected ? "accent" : "neutral"}
                            />
                            <span className="flex flex-col min-w-0">
                                <span className="text-sm font-semibold whitespace-nowrap md:whitespace-normal">
                                    {comp.CompanyName}
                                </span>
                                <span className="hidden md:block text-xs text-muted tabular-nums">
                                    {comp.Tenure}
                                </span>
                            </span>
                        </button>
                    );
                })}
            </div>
        </div>
    );
};

export default TabSelectorButtons;
