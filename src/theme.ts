type Theme = "light" | "dark";

const isTheme = (value: string | null): value is Theme => {
    return value === "light" || value === "dark";
};

(() => {
    const root = document.documentElement;
    const systemDark = window.matchMedia("(prefers-color-scheme: dark)");

    try {
        const saved = localStorage.getItem("theme");
        if (isTheme(saved)) {
            root.dataset.theme = saved;
        }
    } catch {
    }

    document.addEventListener("DOMContentLoaded", () => {
        const button = document.getElementById("theme-toggle");
        if (!(button instanceof HTMLButtonElement)) return;

        const icon = button.querySelector<HTMLSpanElement>(".icon");

        const isDark = (): boolean =>
            isTheme(root.dataset.theme ?? null)
                ? root.dataset.theme === "dark"
                : systemDark.matches;

        const updateButton = (): void => {
            const dark = isDark();
            button.setAttribute("aria-pressed", String(dark));
            button.setAttribute(
                "aria-label",
                dark ? "Switch to light theme" : "Switch to dark theme"
            );

            if (icon) {
                icon.classList.toggle("sun-icon", dark);
                icon.classList.toggle("moon-icon", !dark);
            }
        };

        button.addEventListener("click", () => {
            const next: Theme = isDark() ? "light" : "dark";
            root.dataset.theme = next;
            try {
                localStorage.setItem("theme", next);
            } catch {
            }
            updateButton();
        });

        systemDark.addEventListener("change", updateButton);

        updateButton();
    });
})();