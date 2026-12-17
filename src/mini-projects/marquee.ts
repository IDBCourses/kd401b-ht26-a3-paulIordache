import {group, motionQuery, toggle, track, viewport} from "./html_elements";

function makeClone(source: HTMLElement): HTMLElement {
    const clone = source.cloneNode(true) as HTMLElement;
    clone.dataset.clone = "true";
    clone.setAttribute("aria-hidden", "true"); // hidden from screen readers
    clone.querySelectorAll<HTMLElement>("a, button").forEach((el) => {
        el.tabIndex = -1;
    });
    return clone;
}

function build(): void {
    if (!viewport || !track || !group) return;

    track.querySelectorAll("[data-clone]").forEach((el) => el.remove());

    if (motionQuery.matches) {
        viewport.tabIndex = 0;
        viewport.setAttribute("role", "region");
        viewport.setAttribute("aria-label", "Projects, scrollable");
        return;
    }

    viewport.removeAttribute("tabindex");
    viewport.removeAttribute("role");
    viewport.removeAttribute("aria-label");

    const groupWidth = group.getBoundingClientRect().width;
    if (groupWidth <= 0) return;

    const copiesPerHalf = Math.max(1, Math.ceil(viewport.clientWidth / groupWidth));
    for (let i = 1; i < copiesPerHalf * 2; i++) {
        track.appendChild(makeClone(group));
    }
}

toggle?.addEventListener("click", () => {
    const paused = track?.classList.toggle("is-paused") ?? false;
    toggle.setAttribute("aria-pressed", String(paused));
    toggle.textContent = paused ? "Resume scrolling" : "Pause scrolling";
});

let resizeTimer: number | undefined;
window.addEventListener("resize", () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(build, 150);
});
motionQuery.addEventListener("change", build);

if (document.readyState === "complete") {
    build();
} else {
    window.addEventListener("load", build);
}