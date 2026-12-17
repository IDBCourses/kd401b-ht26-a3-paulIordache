import {Project} from "./types";

export const projects: Project[] = [
    {
        id: "3d-room-viewer",
        title: "3D Room viewer",
        shortDescription: "Interactive 3D viewer built in Go",
        detailedDescription: "Interactive 3D viewer built in Go with real-time camera controls and custom mesh rendering.",
        image: "images/castle.png",
        alt: "Mini project card of the castle project",
        link: "#",
        tags: ["C++", "Game Design"]
    },
    {
        id: "animating-half-life",
        title: "Animating Half Life",
        shortDescription: "Animation project using blender",
        detailedDescription: "Character rigging, keyframe animation, and lighting study recreated in Blender.",
        image: "images/hl.jpg",
        alt: "Half life photo as a snippet",
        link: "#",
        tags: ["Figma", "Game Design"]
    },
    {
        id: "chess-elo-tracker",
        title: "Chess.com Elo Tracker",
        shortDescription: "App built in Java that tracks Chess.com elo",
        detailedDescription: "Desktop application built in Java that fetches player stats and visualizes Elo rating progression.",
        image: "images/chess.jpg",
        alt: "Floating chess board with a seaside background",
        link: "#",
        tags: ["C++", "Finance"]
    },
    {
        id: "guess-my-coffee-taste",
        title: "Guess my Coffee Taste",
        shortDescription: "App developed in Python that guesses the user's coffee preferences.",
        detailedDescription: "Recommendation engine developed in Python that predicts coffee roast and brew preferences from user answers.",
        image: "images/coffee.jpg",
        alt: "Metal coffee table in a castle",
        link: "#",
        tags: ["Javascript", "Finance"]
    },
    {
        id: "online-tv",
        title: "Online TV",
        shortDescription: "Extension for VLC made for viewing TV programs on a smart device",
        detailedDescription: "Custom VLC extension designed to stream and organize live TV channels on smart devices.",
        image: "images/tv.jpg",
        alt: "Old tv on a castle floor",
        link: "#",
        tags: ["Javascript", "Websites"]
    },
    {
        id: "movie-list",
        title: "Movie List",
        shortDescription: "Save and rate movies using this platform",
        detailedDescription: "Full-stack watchlist platform for cataloging, scoring, and filtering watched films.",
        image: "images/dda.jpg",
        alt: "Snippet Image from Dog Day Afternoon",
        link: "#",
        tags: ["Figma", "Javascript", "Websites"]
    }
];