import {getRequiredElement} from "../utilities";
import {noFiltersText} from "./data";

export const filterButton = getRequiredElement<HTMLButtonElement>(".filter-button");
export const filterMenus = getRequiredElement<HTMLElement>(".filter-menus");
export const filterList = getRequiredElement<HTMLElement>("#filter-list");
export const filterList2 = getRequiredElement<HTMLElement>("#filter-list2");

export const filterWrapper = document.querySelector<HTMLElement>(".filter-wrapper");
export const listFilters = document.querySelector<HTMLElement>(".list-filters");
export const searchInput = document.querySelector<HTMLInputElement>(".search-field input[type='search']");
export const searchForm = document.querySelector<HTMLFormElement>(".search-bar");

export const items = Array.from(filterList.querySelectorAll<HTMLLIElement>(".filter-item"));

export const zeroFiltersSpan = document.createElement("span");
zeroFiltersSpan.className = "no-filters-text";
zeroFiltersSpan.textContent = noFiltersText;
