import {getRequiredElement} from "../utilities";

export const detailedToggle = getRequiredElement<HTMLButtonElement>("#detailed-projects-toggle");
export const marqueeToggle = getRequiredElement<HTMLButtonElement>("#marquee-toggle");
export const projectsDetailedToggle = getRequiredElement<HTMLElement>("#group-projects");
export const marqueeViewport = getRequiredElement<HTMLElement>("#marquee-viewport");
export const marqueeTrack = getRequiredElement<HTMLElement>(".marquee-track");
export const detailedSearch = getRequiredElement<HTMLElement>("#detailed-projects-search");


export const projectGlance = getRequiredElement<HTMLElement>("#project-glance");
export const projectGlanceBackdrop = getRequiredElement<HTMLElement>("#project-glance-backdrop");
export const projectGlanceTitle = getRequiredElement<HTMLElement>("#project-glance-title");
export const projectGlanceClose = getRequiredElement<HTMLButtonElement>("#project-glance-close");