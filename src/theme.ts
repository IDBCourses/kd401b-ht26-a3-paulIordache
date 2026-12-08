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

        const isDark = (): boolean =>
            isTheme(root.dataset.theme ?? null)
                ? root.dataset.theme === "dark"
                : systemDark.matches;

        const updateButton = (): void => {
            button.setAttribute("aria-pressed", String(isDark()));
            button.textContent = isDark() ? "Switch to light" : "Switch to dark";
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