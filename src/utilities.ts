export function getRequiredElement<T extends HTMLElement>(selector: string): T {
    const el = document.querySelector<T>(selector);
    if (!el) throw new Error(`Missing required element: ${selector}`);
    return el;
}