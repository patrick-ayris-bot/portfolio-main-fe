"use client";

import React, {useLayoutEffect, useRef} from "react";

interface IRoleDurationProps {
    durationText: string;
    /** Whether a tenure precedes the duration, so a separator dot is shown between them. */
    hasTenure: boolean;
}

/** Marks the separator as sitting at the start of a wrapped line, where it is hidden. */
export const WRAPPED_ATTRIBUTE = "data-wrapped";

/**
 * True when the duration piece has wrapped onto a line below the tenure and starts that line,
 * which would otherwise leave the separator dot as the first thing on the line.
 */
export const startsWrappedLine = (piece: HTMLElement, line: HTMLElement): boolean => {
    const pieceRect = piece.getBoundingClientRect();
    const lineRect = line.getBoundingClientRect();
    if (lineRect.height === 0) {
        return false;
    }
    const onLaterLine = pieceRect.top >= lineRect.top + lineRect.height / 2;
    const atLineStart = pieceRect.left <= lineRect.left + 1;
    return onLaterLine && atLineStart;
};

/**
 * Duration shown after the tenure, with its separator dot. The separator and duration stay
 * together on one line. When that piece wraps onto its own line, the separator is hidden so
 * the line never starts with a dot. The check runs before paint and again whenever the line
 * changes size, so it follows viewport and font changes.
 */
export const RoleDuration: React.FC<IRoleDurationProps> = ({durationText, hasTenure}) => {
    const pieceRef = useRef<HTMLSpanElement>(null);

    useLayoutEffect(() => {
        const piece = pieceRef.current;
        const line = piece?.closest("p");
        if (!piece || !line || !hasTenure) {
            return;
        }
        const update = () => {
            piece.toggleAttribute(WRAPPED_ATTRIBUTE, startsWrappedLine(piece, line));
        };
        update();
        if (typeof ResizeObserver === "undefined") {
            return;
        }
        const observer = new ResizeObserver(update);
        observer.observe(line);
        return () => observer.disconnect();
    }, [durationText, hasTenure]);

    return (
        <span ref={pieceRef} className="group/duration whitespace-nowrap" data-testid="role-duration">
            {hasTenure && (
                <span
                    aria-hidden="true"
                    className="group-data-[wrapped]/duration:invisible"
                    data-testid="role-duration-separator"
                >
                    {"· "}
                </span>
            )}
            {durationText}
        </span>
    );
};

export default RoleDuration;
