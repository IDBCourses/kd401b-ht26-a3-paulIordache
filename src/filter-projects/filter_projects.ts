import {projects} from "../project-card/data";
import {renderDetailedProjects} from "../project-card/projects";
import {HOVER_CLOSE_DELAY, HOVER_OPEN_DELAY} from "./data";
import {
    filterButton,
    filterList,
    filterList2,
    filterMenus,
    filterWrapper,
    items,
    listFilters,
    searchForm,
    searchInput,
    zeroFiltersSpan
} from "./html_elements";
import {SecondListItem, subMenus, TimerId} from "./types";

export let filter_projects: HTMLElement[] = [];

document.addEventListener("DOMContentLoaded", () => {
    const updateEmptyFiltersMessage = (): void => {
        if (!listFilters) return;

        if (filter_projects.length === 0) {
            if (!listFilters.contains(zeroFiltersSpan)) {
                listFilters.appendChild(zeroFiltersSpan);
            }
        } else {
            zeroFiltersSpan.remove();
        }
    };

    updateEmptyFiltersMessage();

    let openTimer: TimerId | null = null;
    let closeTimer: TimerId | null = null;

    const applyFilters = (): void => {
        const query = searchInput?.value.trim().toLowerCase() ?? "";

        const activeTags = Object.entries(subMenus)
            .filter(([key]) => key !== "Sort by")
            .flatMap(([, list]) => list)
            .filter((item) => item.checkMark)
            .map((item) => item.label.toLowerCase());

        const filteredProjects = projects.filter((project) => {
            const projectTags = project.tags.map((tag) => tag.toLowerCase());

            const matchesSearch =
                query === "" ||
                project.title.toLowerCase().includes(query) ||
                project.detailedDescription.toLowerCase().includes(query) ||
                projectTags.some((tag) => tag.includes(query));

            const matchesTags =
                activeTags.length === 0 ||
                activeTags.some((selected) => projectTags.includes(selected));

            return matchesSearch && matchesTags;
        });

        renderDetailedProjects(filteredProjects);
    };

    searchInput?.addEventListener("input", applyFilters);
    searchForm?.addEventListener("submit", (e: SubmitEvent) => {
        e.preventDefault();
        applyFilters();
    });

    const clearTimers = (): void => {
        if (openTimer) {
            clearTimeout(openTimer);
            openTimer = null;
        }
        if (closeTimer) {
            clearTimeout(closeTimer);
            closeTimer = null;
        }
    };

    const closeSubMenu = (): void => {
        clearTimers();
        filterList2.hidden = true;
        filterList2.innerHTML = "";
        items.forEach((item) =>
            item.classList.remove("is-selected"));
    };

    const setMenuOpen = (open: boolean): void => {
        filterList.hidden = !open;
        filterButton.setAttribute("aria-expanded", String(open));
        if (!open) {
            closeSubMenu();
        }
    };

    const renderSubMenu = (key: string, options: SecondListItem[]): void => {
        filterList2.innerHTML = "";
        options.forEach((item) => {
            const filterItem = document.createElement("li");
            filterItem.className = "filter-item";
            filterItem.classList.toggle("is-checked", item.checkMark);

            const icon = document.createElement("span");
            icon.className = "icon-color";
            if (item.icon) {
                icon.classList.add(item.icon);
            }

            const text = document.createElement("span");
            text.textContent = item.label;

            const checkMarkIcon = document.createElement("span");
            checkMarkIcon.className = "icon check-icon";
            checkMarkIcon.setAttribute("aria-hidden", "true");

            filterItem.append(text, checkMarkIcon);
            item.icon && filterItem.prepend(icon);

            filterItem.addEventListener("click", () => {
                item.checkMark = !item.checkMark;
                filterItem.classList.toggle("is-checked", item.checkMark);

                if (item.checkMark) {
                    const activeFilter = document.createElement("div");
                    activeFilter.classList.add("active-filter");
                    activeFilter.dataset.label = item.label;

                    const text = document.createElement("span");
                    text.textContent = item.label;

                    const closeIcon = document.createElement("span");
                    closeIcon.className = "icon close-icon";
                    closeIcon.addEventListener("click", () => {
                        item.checkMark = false;
                        filterItem.classList.remove("is-checked");

                        const index = filter_projects.indexOf(activeFilter);
                        if (index !== -1) {
                            filter_projects[index].remove();
                            filter_projects.splice(index, 1);
                        }

                        updateEmptyFiltersMessage();

                        if (key !== "Sort by") {
                            applyFilters();
                        }
                    });

                    filter_projects.push(activeFilter);
                    activeFilter.append(text, closeIcon);
                    listFilters?.append(activeFilter);
                    updateEmptyFiltersMessage();
                } else {
                    const index = filter_projects.findIndex((el) => el.dataset.label === item.label);
                    if (index !== -1) {
                        filter_projects[index].remove();
                        filter_projects.splice(index, 1);
                    }
                    updateEmptyFiltersMessage();
                }

                if (key !== "Sort by") {
                    applyFilters();
                }
            });

            filterList2.appendChild(filterItem);
        });
    };

    const openSubMenuForItem = (item: HTMLLIElement): void => {
        const key = item.querySelector("span")?.textContent?.trim();
        const options = key ? subMenus[key] : undefined;
        if (!key || !options || filterList.hidden) {
            return;
        }

        items.forEach((el) => el.classList.remove("is-selected"));
        item.classList.add("is-selected");

        renderSubMenu(key, options);
        filterList2.hidden = false;

        const topOffset = item.offsetTop - filterList2.clientTop;
        const leftOffset = filterList.offsetWidth - 4;

        filterMenus.style.setProperty("--filter2-top", `${topOffset}px`);
        filterMenus.style.setProperty("--filter2-left", `${leftOffset}px`);
    };

    const scheduleCloseSubMenu = (): void => {
        if (closeTimer) {
            clearTimeout(closeTimer);
        }
        closeTimer = setTimeout(() => {
            closeSubMenu();
        }, HOVER_CLOSE_DELAY);
    };

    items.forEach((item) => {
        item.addEventListener("mouseenter", () => {
            if (closeTimer) {
                clearTimeout(closeTimer);
                closeTimer = null;
            }
            if (openTimer) {
                clearTimeout(openTimer);
            }
            openTimer = setTimeout(() => {
                openSubMenuForItem(item);
            }, HOVER_OPEN_DELAY);
        });

        item.addEventListener("mouseleave", () => {
            if (openTimer) {
                clearTimeout(openTimer);
                openTimer = null;
            }
            scheduleCloseSubMenu();
        });
    });

    filterList2.addEventListener("mouseenter", () => {
        if (closeTimer) {
            clearTimeout(closeTimer);
            closeTimer = null;
        }
    });

    filterList2.addEventListener("mouseleave", () => {
        scheduleCloseSubMenu();
    });

    filterButton.addEventListener("click", (e: MouseEvent) => {
        e.preventDefault();
        const isOpen = !filterList.hidden;
        setMenuOpen(!isOpen);
    });

    document.addEventListener("click", (e: MouseEvent) => {
        if (
            filterWrapper
            && e.target instanceof Node
            && !filterWrapper.contains(e.target)
        ) {
            setMenuOpen(false);
        }
    });

    document.addEventListener("keydown", (e: KeyboardEvent) => {
        if (e.key === "Escape" && !filterList.hidden) {
            setMenuOpen(false);
            filterButton.focus();
        }
    });
});
