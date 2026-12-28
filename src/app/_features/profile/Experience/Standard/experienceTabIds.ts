/** Id prefix shared by the role tabs and the role detail panel. */
export const tabElementId = (idPrefix: string, jobId: string): string => `${idPrefix}-tab-${jobId}`;
export const panelElementId = (idPrefix: string, jobId: string): string => `${idPrefix}-panel-${jobId}`;
