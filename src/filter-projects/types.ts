export type TimerId = ReturnType<typeof setTimeout>;

export type SecondListItem = {
    icon: string | null;
    label: string;
    checkMark: boolean;
}

export const subMenus: Record<string, SecondListItem[]> = {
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