import {getRequiredElement} from "../utilities";

export const viewport = getRequiredElement<HTMLElement>(".marquee-viewport");
export const track = getRequiredElement<HTMLElement>(".marquee-track");
export const group = getRequiredElement<HTMLElement>(".marquee-group");
export const toggle = getRequiredElement<HTMLButtonElement>("#marquee-toggle");
export const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");