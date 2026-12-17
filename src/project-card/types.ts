export type NonEmptyTags = [string, ...string[]];

export interface Project {
    id: string;
    title: string;
    shortDescription: string;
    detailedDescription: string;
    image: string;
    alt: string;
    link: string;
    tags: NonEmptyTags;
}