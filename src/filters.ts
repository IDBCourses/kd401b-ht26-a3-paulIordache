type TimerId = ReturnType<typeof setTimeout>;

// icon must match desired CSS class (e.g. figma-logo)
type SecondListItem = {
    icon: string | null;
    label: string;
    checkMark: boolean;
}

let filters: HTMLElement[] = [];

document.addEventListener("DOMContentLoaded", () => {
    const filterButton = document.querySelector<HTMLButtonElement>(".filter-button");
    const filterWrapper = document.querySelector<HTMLElement>(".filter-wrapper");
    const filterMenus = document.querySelector<HTMLElement>(".filter-menus");
    const listFilters = document.querySelector<HTMLElement>(".list-filters");
    const filterList = document.getElementById("filter-list");
    const filterList2 = document.getElementById("filter-list2");

    if (!filterButton || !filterList || !filterList2 || !filterMenus) {
        return;
    }

    const HOVER_OPEN_DELAY = 180;
    const HOVER_CLOSE_DELAY = 50;

    const subMenus: Record<string, SecondListItem[]> = {
        "Sort by": [
            {icon: null, label: "Date", checkMark: false},
            {icon: null, label: "Name", checkMark: false},
        ],
        "Software": [
            {icon: "figma-logo", label: "Figma", checkMark: false},
            {icon: "js-logo", label: "Javascript", checkMark: false},
            {icon: "cpp-logo", label: "C++", checkMark: false}
        ],
        "Field": [
            {icon: null, label: "Finance", checkMark: false},
            {icon: null, label: "Game Design", checkMark: false},
            {icon: null, label: "Websites", checkMark: false}
        ],
    };

    const items = Array.from(filterList.querySelectorAll<HTMLLIElement>(".filter-item"));
    let openTimer: TimerId | null = null;
    let closeTimer: TimerId | null = null;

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

    const renderSubMenu = (options: SecondListItem[]): void => {
        filterList2.innerHTML = "";
        options.forEach((item) => {
            const filterItem = document.createElement("li");
            filterItem.className = "filter-item";
            // restore the saved state when the submenu is re-rendered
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

            // toggle the check mark on click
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

                        const index = filters.indexOf(activeFilter);
                        if (index !== -1) {
                            filters[index].remove();
                            filters.splice(index, 1);
                        }
                    });

                    filters.push(activeFilter);
                    activeFilter.append(text, closeIcon);
                    listFilters?.append(activeFilter);
                } else {
                    const index = filters.findIndex((el) => el.dataset.label === item.label);
                    if (index !== -1) {
                        filters[index].remove();
                        filters.splice(index, 1);
                    }
                }
                console.log(filters);
            });

            filterList2.appendChild(filterItem);
        });
    };

    const openSubMenuForItem = (item: HTMLLIElement): void => {
        // textContent can be null, so use ?. here as well
        const key = item.querySelector("span")?.textContent?.trim();
        const options = key ? subMenus[key] : undefined;
        if (!options || filterList.hidden) {
            return;
        }

        items.forEach((el) => el.classList.remove("is-selected"));
        item.classList.add("is-selected");

        renderSubMenu(options);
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
        // e.target is EventTarget | null, but contains() needs a Node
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