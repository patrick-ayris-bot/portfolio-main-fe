"use client";

import {useSyncExternalStore} from "react";
import {IJobInfo} from "@/app/_models/user";
import {resolveDurations} from "../experienceUtils";

const subscribeToNothing = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

/**
 * Returns the server-resolved durations while rendering on the server and during hydration,
 * so the client matches the statically built HTML. Once hydrated, it recalculates them with
 * the current date, so "Present" roles stay current without a rebuild.
 */
export const useCurrentDurations = (
    jobExperience: IJobInfo[],
    serverDurations: Record<string, string | null> | undefined,
): Record<string, string | null> | undefined => {
    const isHydrated = useSyncExternalStore(subscribeToNothing, getClientSnapshot, getServerSnapshot);

    return isHydrated ? resolveDurations(jobExperience, new Date()) : serverDurations;
};
