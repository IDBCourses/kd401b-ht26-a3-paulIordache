import {Project} from "./types";
import {projects} from "./data";
import {
    detailedSearch,
    detailedToggle,
    marqueeToggle,
    marqueeTrack,
    marqueeViewport, projectGlance, projectGlanceBackdrop, projectGlanceClose, projectGlanceTitle,
    projectsDetailedToggle
} from "./html_elements";

function createProjectCard(project: Project, isDetailed: boolean): HTMLLIElement {
    const li = document.createElement("li");
    li.className = isDetailed ? "project-card detailed" : "project-card";
    li.dataset.projectId = project.id;

    const figure = document.createElement("figure");
    figure.className = "project-photo";

    const img = document.createElement("img");
    img.src = project.image;
    img.alt = project.alt;
    img.width = 440;
    img.height = 330;
    img.loading = "lazy";
    figure.appendChild(img);

    const body = document.createElement("div");
    body.className = "project-body";

    const heading = document.createElement("h3");
    heading.className = isDetailed ? "title title-md project-title" : "title title-md";

    const link = document.createElement("a");
    link.className = "project-link";
    link.href = project.link;
    link.textContent = project.title;
    heading.appendChild(link);

    if (isDetailed) {
        const titleWrapper = document.createElement("div");
        titleWrapper.style.textAlign = "center";
        titleWrapper.appendChild(heading);
        body.appendChild(titleWrapper);
    } else {
        body.appendChild(heading);
    }

    const description = document.createElement("p");
    description.className = "body-caption";
    description.textContent = isDetailed ? project.detailedDescription : project.shortDescription;
    body.appendChild(description);

    if (isDetailed) {
        const tagsContainer = document.createElement("div");
        tagsContainer.className = "project-tags";

        project.tags.forEach((tag) => {
            const tagEl = document.createElement("span");
            tagEl.className = "project-tag";
            tagEl.textContent = tag;
            tagsContainer.appendChild(tagEl);
        });

        body.appendChild(tagsContainer);
    }

    li.append(figure, body);
    return li;
}

export function renderMarqueeProjects(items: Project[] = projects): void {
    const marqueeList = document.querySelector(".marquee-group") as HTMLUListElement | null;
    if (marqueeList) {
        marqueeList.replaceChildren(...items.map((project) => createProjectCard(project, false)));
    }
}

export function renderDetailedProjects(items: Project[] = projects): void {
    const detailedList = document.getElementById("group-projects") as HTMLUListElement | null;
    if (detailedList) {
        detailedList.replaceChildren(...items.map((project) => createProjectCard(project, true)));
    }
}

renderMarqueeProjects();
renderDetailedProjects();

detailedToggle?.addEventListener("click", () => {
    if (!detailedToggle || !marqueeToggle || !marqueeViewport || !marqueeTrack || !detailedSearch || !projectsDetailedToggle) {
        return;
    }

    const showingSearch = detailedSearch.hidden;

    detailedSearch.hidden = !showingSearch;
    marqueeViewport.hidden = showingSearch;
    marqueeToggle.hidden = showingSearch;
    projectsDetailedToggle.hidden = !showingSearch;

    if (showingSearch) {
        marqueeTrack.classList.add("is-paused");
    } else {
        const wasManuallyPaused = marqueeToggle.getAttribute("aria-pressed") === "true";
        marqueeTrack.classList.toggle("is-paused", wasManuallyPaused);
    }

    detailedToggle.setAttribute("aria-expanded", String(showingSearch));
    detailedToggle.textContent = showingSearch ? "Hide detailed projects" : "Show detailed projects";
});

let lastFocusedElement: HTMLElement | null = null;

const openProjectGlance = (project: Project): void => {
    if (!projectGlance || !projectGlanceBackdrop || !projectGlanceTitle) {
        return;
    }

    lastFocusedElement = document.activeElement as HTMLElement | null;
    marqueeTrack?.classList.add("is-paused");

    projectGlanceTitle.textContent = project.title;
    projectGlanceBackdrop.hidden = false;
    projectGlance.hidden = false;
    projectGlanceClose?.focus();
};

const closeProjectGlance = (): void => {
    if (!projectGlance || !projectGlanceBackdrop || projectGlance.hidden) {
        return;
    }

    projectGlanceBackdrop.hidden = true;
    projectGlance.hidden = true;

    if (detailedSearch?.hidden && marqueeToggle?.getAttribute("aria-pressed") !== "true") {
        marqueeTrack?.classList.remove("is-paused");
    }

    lastFocusedElement?.focus();
};

document.addEventListener("click", (e: MouseEvent) => {
    if (!(e.target instanceof Element)) {
        return;
    }

    const card = e.target.closest<HTMLElement>(".project-card");
    if (!card) {
        return;
    }

    e.preventDefault();
    const projectId = card.dataset.projectId;
    const project = projects.find((item) => item.id === projectId);
    if (project) {
        openProjectGlance(project);
    }
});

projectGlanceClose?.addEventListener("click", closeProjectGlance);
projectGlanceBackdrop?.addEventListener("click", closeProjectGlance);

document.addEventListener("keydown", (e: KeyboardEvent) => {
    if (e.key === "Escape" && projectGlance && !projectGlance.hidden) {
        e.stopPropagation();
        closeProjectGlance();
    }
});