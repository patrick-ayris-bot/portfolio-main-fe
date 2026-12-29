import {faGithub} from "@fortawesome/free-brands-svg-icons";
import type {IProjectInfo} from "@/app/_models/user";
import {personaAssets} from "./assets";

/** Featured projects, shown first on the Projects page and on the home page. */
export const projects: IProjectInfo[] = [
    {
        id: "feat-1",
        slug: "personal-fintech-app",
        title: "Personal Fintech App",
        description:
            "A personal full-stack application that helps users determine portfolio allocations by turning financial goals and risk preferences into clear, actionable recommendations. Built with Flask, React TypeScript, and Tailwind to practice clean API design, state management, and a focused user workflow.",
        toolList: ["Flask", "React TS", "Tailwind"],
        urlList: [
        ],
        images: [
            {
                image: personaAssets.fintech,
                alt: "Personal Fintech App Pic",
            },
        ],
        caseStudy: {
            problem:
                "Individual investors often rely on scattered spreadsheets to balance risk tolerance, time horizons, and target asset weights. Updating assumptions across multiple sheets is error-prone and makes it hard to compare allocation scenarios side by side.",
            approach:
                "I designed a guided questionnaire and allocation engine backed by a lightweight Flask REST API and a strongly typed React TypeScript frontend. User inputs map deterministically to target portfolio bands, while Tailwind keeps the interface focused on scannable summaries instead of dense tables.",
            highlights: [
                "Separated allocation scoring logic into pure Flask service modules with predictable JSON request and response contracts.",
                "Typed every API payload and form step in TypeScript so state transitions stay validated end to end.",
                "Structured reusable summary cards and responsive Tailwind layouts so allocation breakdowns read cleanly on both desktop and mobile.",
            ],
            results: [
                "Reduced multi-tab spreadsheet modeling into a single guided flow that produces a target breakdown in under two minutes.",
                "Established a clean separation between backend calculation rules and frontend presentation, making new asset classes straightforward to add.",
            ],
        },
    },
];

/** Other projects, shown after the featured projects. */
export const subprojects: IProjectInfo[] = [
    {
        id: "sub-0",
        slug: "stick-figure-adventure",
        title: "Stick Figure Adventure",
        description:
            "Full-stack retro text-based adventure game built with Django, React, and Tailwind. Pair- and mob-programmed with three teammates; containerized with Docker and deployed to Vercel. Focused on clean game state, API design, and collaborative delivery.",
        toolList: ["Django", "Next.js", "Tailwind", "VS Code"],
        urlList: [
        ],
        images: [
            {
                image: personaAssets.stickFigure,
                alt: "Stick Figure Adventure",
            },
        ],
        caseStudy: {
            problem:
                "Building a branching text-based game with a four-person team quickly creates merge conflicts and inconsistent state when room graphs, inventory rules, and UI rendering live in the same layer.",
            approach:
                "We split the project into a containerized Django API responsible for story nodes and player state, paired with a Next.js and Tailwind client that renders room transitions and command history. Pair- and mob-programming sessions kept data models aligned from day one.",
            highlights: [
                "Modeled rooms, exits, and player actions in Django so story updates require data changes rather than UI rewrites.",
                "Containerized local development with Docker so all four teammates ran identical backend environments.",
                "Shipped the frontend to Vercel with clean API boundaries for fast iteration during team sprints.",
            ],
            results: [
                "Delivered a playable end-to-end adventure on schedule across a four-developer team with zero environment drift.",
                "Validated collaborative Git workflows, API contract testing, and responsive retro UI styling.",
            ],
        },
    },
    {
        id: "sub-1",
        slug: "speed-typing-app",
        title: "Speed Typing App",
        description:
            "Typing test application that measures user speed and accuracy while demonstrating the latency of a Python serverless function. Built to explore serverless performance and a simple, responsive front-end interaction.",
        toolList: ["Serverless Function", "React", "VS Code"],
        urlList: [
            {
                name: "github1",
                url: "https://github.com/940s/speed_typing",
                icon: faGithub,
            },
            {
                name: "github2",
                url: "https://github.com/940s/speed_typing_fe",
                icon: faGithub,
            },
        ],
        images: [
            {
                image: personaAssets.speedTyping,
                alt: "Speed Typing Pic",
            },
        ],
        caseStudy: {
            problem:
                "Evaluating how cold starts and round-trip latency of a Python serverless function feel inside a real-time interactive app is hard to judge from benchmarks alone.",
            approach:
                "I paired a lightweight React typing interface with a dedicated Python serverless backend that serves prompts and records session metrics, keeping keystroke feedback local while measuring API response times.",
            highlights: [
                "Isolated real-time WPM and accuracy calculations in React state so typing stays responsive regardless of network latency.",
                "Split the backend function and React frontend into separate repositories with a minimal JSON interface.",
                "Measured cold-start versus warm-invocation response times directly within the session workflow.",
            ],
            results: [
                "Demonstrated clear, repeatable latency characteristics for Python serverless endpoints under interactive workloads.",
                "Delivered a responsive typing test with immediate character-level feedback and clean end-of-round summaries.",
            ],
            links: [
                {
                    label: "Frontend Repo",
                    url: "https://github.com/940s/speed_typing_fe",
                },
            ],
        },
    },
    {
        id: "sub-2",
        slug: "can-of-books",
        title: "Can of Books",
        description:
            "Reading list application with full CRUD operations, user authentication via Auth0, and MongoDB persistence. A straightforward full-stack project focused on clean data modeling and basic API design.",
        toolList: ["React", "Node.js", "Auth0", "MongoDB", "VS Code"],
        urlList: [],
        images: [
            {
                image: personaAssets.books,
                alt: "Can of Books Pic",
            },
        ],
        caseStudy: {
            problem:
                "Personal reading lists often need per-user authentication and reliable CRUD persistence without over-engineering the backend.",
            approach:
                "I built a React client connected to a Node.js and Express REST API backed by MongoDB, integrating Auth0 so each user manages their own authenticated shelf of books.",
            highlights: [
                "Implemented full create, read, update, and delete endpoints in Node.js with MongoDB document schemas.",
                "Secured user-scoped routes with Auth0 token verification so book entries stay isolated per account.",
                "Kept React forms and list views modular for clear state updates after each API mutation.",
            ],
            results: [
                "Delivered a complete authenticated CRUD stack with persistent per-user reading lists.",
                "Reinforced clean REST conventions, schema validation, and token-based authentication patterns.",
            ],
        },
    },
];
