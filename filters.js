document.addEventListener('DOMContentLoaded', () => {
    const filterButton = document.querySelector('.filter-button');
    const filterWrapper = document.querySelector('.filter-wrapper');
    const filterMenus = document.querySelector('.filter-menus');
    const filterList = document.getElementById('filter-list');
    const filterList2 = document.getElementById('filter-list2');

    if (!filterButton || !filterList || !filterList2 || !filterMenus) {
        return;
    }

    const HOVER_OPEN_DELAY = 180;
    const HOVER_CLOSE_DELAY = 50;

    const subMenus = {
        'Sort by': ['Newest', 'Oldest', 'Most relevant'],
        'Software': ['Figma', 'VS Code', 'Blender'],
        'Field': ['Frontend', 'Backend', 'Design'],
        'Other field': ['QA', 'Product', 'DevOps']
    };

    const items = Array.from(filterList.querySelectorAll('.filter-item'));
    let openTimer = null;
    let closeTimer = null;

    const clearTimers = () => {
        if (openTimer) {
            clearTimeout(openTimer);
            openTimer = null;
        }
        if (closeTimer) {
            clearTimeout(closeTimer);
            closeTimer = null;
        }
    };

    const closeSubMenu = () => {
        clearTimers();
        filterList2.hidden = true;
        filterList2.innerHTML = '';
        items.forEach((item) => item.classList.remove('is-selected'));
    };

    const setMenuOpen = (open) => {
        filterList.hidden = !open;
        filterButton.setAttribute('aria-expanded', String(open));
        if (!open) {
            closeSubMenu();
        }
    };

    const renderSubMenu = (options) => {
        filterList2.innerHTML = '';
        options.forEach((label) => {
            const li = document.createElement('li');
            li.className = 'filter-item';

            const span = document.createElement('span');
            span.textContent = label;

            li.appendChild(span);
            filterList2.appendChild(li);
        });
    };

    const openSubMenuForItem = (item) => {
        const key = item.querySelector('span')?.textContent.trim();
        const options = key ? subMenus[key] : null;
        if (!options || filterList.hidden) {
            return;
        }

        items.forEach((el) => el.classList.remove('is-selected'));
        item.classList.add('is-selected');

        renderSubMenu(options);
        filterList2.hidden = false;

        const topOffset = item.offsetTop - filterList2.clientTop;
        const leftOffset = filterList.offsetWidth + 8;

        filterMenus.style.setProperty('--filter2-top', `${topOffset}px`);
        filterMenus.style.setProperty('--filter2-left', `${leftOffset}px`);
    };

    const scheduleCloseSubMenu = () => {
        if (closeTimer) {
            clearTimeout(closeTimer);
        }
        closeTimer = setTimeout(() => {
            closeSubMenu();
        }, HOVER_CLOSE_DELAY);
    };

    items.forEach((item) => {
        item.addEventListener('mouseenter', () => {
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

        item.addEventListener('mouseleave', () => {
            if (openTimer) {
                clearTimeout(openTimer);
                openTimer = null;
            }
            scheduleCloseSubMenu();
        });
    });

    filterList2.addEventListener('mouseenter', () => {
        if (closeTimer) {
            clearTimeout(closeTimer);
            closeTimer = null;
        }
    });

    filterList2.addEventListener('mouseleave', () => {
        scheduleCloseSubMenu();
    });

    filterButton.addEventListener('click', (e) => {
        e.preventDefault();
        const isOpen = !filterList.hidden;
        setMenuOpen(!isOpen);
    });

    document.addEventListener('click', (e) => {
        if (filterWrapper && !filterWrapper.contains(e.target)) {
            setMenuOpen(false);
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !filterList.hidden) {
            setMenuOpen(false);
            filterButton.focus();
        }
    });
});