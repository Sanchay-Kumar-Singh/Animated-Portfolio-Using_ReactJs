import { Github, Star, Code, Sparkles, Eye, Play, X } from "lucide-react";
import { useState, useEffect } from "react";

import ai from "../assets/certificates/ai.png";
import data from "../assets/certificates/data.png";
import tcs from "../assets/certificates/tcs.png";
import java from "../assets/certificates/java.png";

import linkedinImg from "../assets/image.png";
import githubImg from "../assets/image3.png";
import leetcodeImg from "../assets/image2.png";

const projects = [
    // {
    //     id: 7,
    //     title: "Travel Website",
    //     category: "Travel Website",
    //     description:
    //         "A responsive Airbnb-inspired travel website built. Features a modern UI, dynamic sections for destinations and packages, and smooth animations for a seamless user experience.",
    //     image: "/projects/project7.png",
    //     video: "/projects/videos/nauracare-demo.mp4",
    //     tags: ["HTML5", "CSS3", "JavaScript(ES6+)"],
    //     demoUrl: "https://sanchay-airbnb.vercel.app/",
    //     githubUrl:
    //         "https://github.com/Sanchay-Kumar-Singh/Airbnb_Travel_Website-Build_Using_Javascript.git",
    //     featured: true,
    //     accentColor: "from-emerald-500 to-teal-600",
    //     status: "Live",
    //     highlights: ["◉ Dynamic destination and package sections"],
    // },

    {
        id: 7,
        title: "Code Editor",
        category: "Code Editor",
        description:
            "Built a simple web-based code editor allows users to write and run code directly in the browser. Implemented a clean and user-friendly interface for easy coding",
        image: "/projects/project7.png",
        video: "/projects/videos/nauracare-demo.mp4",
        tags: ["HTML5", "CSS3", "JavaScript(ES6+)"],
        demoUrl: "https://sanchay-code-editor.vercel.app/",
        githubUrl:
            "https://github.com/Sanchay-Kumar-Singh/Code_Editor-Bulid-Using-JavaScript.git",
        featured: true,
        accentColor: "from-emerald-500 to-teal-600",
        status: "Live",
        highlights: ["◉ Code Execution & Preview"],
    },

    {
        id: 8,
        title: "Real-Time News Website",
        category: "Real-Time News Website",
        description:
            "Built a responsive news website that fetches real-time news using APIs. Implemented clean UI, dynamic search, and category filters for a smooth user experience.",
        image: "/projects/project8.png",
        video: "/projects/videos/genaxix-demo.mp4",
        tags: [
            "HTML5",
            "CSS3",
            "JavaScript(ES6+)",
            "Google Gemini News API",
        ],
        demoUrl:
            "https://news-website-build-using-javascript.vercel.app/",
        githubUrl:
            "https://github.com/Sanchay-Kumar-Singh/Real-Time-News-Website_Using_Javascript.git",
        featured: true,
        accentColor: "from-slate-500 to-purple-600",
        status: "Live",
        highlights: ["◉ Real-time news fetching using APIs"],
    },

    // {
    //     id: 3,
    //     title: "Grocery Web Application",
    //     category: "Grocery Web Application",
    //     description:
    //         "A responsive grocery web app built for everyday needs. Features product listings, shopping cart, and a smooth checkout experience with a modern UI.",
    //     image: "/projects/project3.png",
    //     video: "/projects/videos/blogni-demo.mp4",
    //     tags: ["React.js", "Tailwind CSS", "Mock API", "Custom Authentication"],
    //     demoUrl: "https://grocery-delivery-web-app.vercel.app/",
    //     githubUrl:
    //         "https://github.com/Sanchay-Kumar-Singh/Grocery-Delivery_Web_App.git",
    //     accentColor: "from-amber-500 to-orange-600",
    //     status: "Live",
    //     highlights: ["◉ Shopping cart with smooth checkout flow"],
    // },

    {
        id: 1,
        title: "LlaMa Powered AI-Chat",
        category: "LlaMa Powered AI-Chat",
        description:
            "An AI-powered platform built with the LLaMA large language model, delivering intelligent and context-aware text generation. The system is designed for scalability, fast performance, and easy integration with modern applications.",
        image: "/projects/project1.png",
        video: "/projects/videos/vante-demo.mp4",
        tags: ["React.js", "CSS3", "LlaMa AI API"],
        demoUrl: "https://llama-ai-using-react-js.vercel.app/",
        githubUrl:
            "https://github.com/Sanchay-Kumar-Singh/Llama-Ai_Using_React_Js.git",
        featured: true,
        accentColor: "from-purple-500 to-indigo-600",
        status: "Live",
        highlights: ["◉ Intelligent text generation powered by LLaMA"],
    },

    {
        id: 6,
        title: "Blog-Platform",
        category: "Blog Platform",
        description:
            "A full-stack blog platform that allows users to create, manage, and explore blog posts through a clean and responsive interface. The platform demonstrates modern web development with React.js, REST APIs, authentication, and database integration.",
        image: "/projects/project6.png",
        video: "/projects/videos/blog-demo.mp4",
        tags: [
            "React.js",
            "Tailwind CSS",
            "Node.js",
            "Express.js",
            "MongoDB",
            "REST API",
            "JWT Auth",
        ],
        demoUrl: "https://blog-platform-4l1r.vercel.app/",
        githubUrl:
            "https://github.com/Sanchay-Kumar-Singh/Blog-Platform",
        featured: true,
        accentColor: "from-blue-500 to-cyan-600",
        status: "Live",
        highlights: ["◉ Create, manage, and explore blog posts"],
    },

    {
        id: 4,
        title: "AI-Powered SaaS Web App",
        category: "AI-Powered SaaS Web App",
        description:
            "An AI-Powered SaaS Web App offering resume analysis, article and blog content generation, and background removal, delivered through a clean, intuitive, and efficient user interface.",
        image: "/projects/project4.png",
        video: "/projects/videos/spendlix-demo.mp4",
        tags: [
            "React.js",
            "Tailwind CSS",
            "Google Gemini API",
            "Cplipdrop API",
            "Clerk Authentication",
            "Node.js",
            "Express.js",
            "PostgreSQL (Neon)",
        ],
        demoUrl: "https://intellicore-ai-dusky.vercel.app/",
        githubUrl:
            "https://github.com/Sanchay-Kumar-Singh/AI-Powered_SaaS_Web_App_Using-PERN_STACK.git",
        accentColor: "from-rose-500 to-pink-600",
        status: "Live",
        highlights: ["◉ AI-powered SaaS Features"],
    },

    {
        id: 2,
        title: "Finance & Expense Tracker Web App",
        category: "Finance & Expense Tracker Web App",
        description:
            "A responsive finance management application built with a modern UI. Features smart expense tracking, budget insights, and an intuitive dashboard for effortless money management.",
        image: "/projects/project2.png",
        video: "/projects/videos/converse-demo.mp4",
        tags: [
            "React.js",
            "Tailwind CSS",
            "Node.js",
            "Express.js",
            "JWT Authentication",
            "MonogoDb",
        ],
        demoUrl: "https://finance-expense-beta.vercel.app/",
        githubUrl:
            "https://github.com/Sanchay-Kumar-Singh/Finance-Expense_Tracker_Web_App_Using-MERN_STACK.git",
        featured: true,
        accentColor: "from-blue-500 to-cyan-600",
        status: "Live",
        highlights: ["◉ Track and Save"],
    },

    {
        id: 9,
        title: "TrackPath – Job Application Tracker",
        category: "Job Application Tracker",
        description:
            "A full-stack MERN application designed to help job seekers organize and track their job applications in one place. The platform provides a structured way to manage applications, monitor their progress, and stay organized throughout the job search journey.",
        image: "/projects/project9.png",
        video: "/projects/videos/trackpath-demo.mp4",
        tags: [
            "React.js",
            "Tailwind CSS",
            "Node.js",
            "Express.js",
            "MongoDB",
            "REST API",
            "JWT Auth",
        ],
        demoUrl:
            "https://track-path-job-application-tracking-kappa.vercel.app/login",
        githubUrl:
            "https://github.com/Sanchay-Kumar-Singh/TrackPath-Job_Application_Tracking_System-Using-MERN-Stack",
        featured: true,
        accentColor: "from-emerald-500 to-teal-600",
        status: "Live",
        highlights: ["◉ Manage and monitor application progress"],
    },
];

const categoryColors = {
    "Real-Time News Website":
        "from-purple-500/20 to-indigo-600/20 text-purple-600 border-purple-500/30",

    "Code Editor":
        "from-blue-500/20 to-cyan-600/20 text-blue-600 border-blue-500/30",

    "LlaMa Powered AI-Chat":
        "from-amber-500/20 to-orange-600/20 text-amber-600 border-amber-500/30",

    "Finance & Expense Tracker Web App":
        "from-rose-500/20 to-pink-600/20 text-rose-600 border-rose-500/30",

    "Grocery Web Application":
        "from-violet-500/20 to-purple-600/20 text-violet-600 border-violet-500/30",

    "AI-Powered SaaS Web App":
        "from-orange-500/20 to-red-600/20 text-orange-600 border-orange-500/30",

    "Blog Platform":
        "from-blue-500/20 to-cyan-600/20 text-blue-600 border-blue-500/30",

    "Job Application Tracker":
        "from-emerald-500/20 to-teal-600/20 text-emerald-600 border-emerald-500/30",
};

const profiles = [
    {
        name: "LinkedIn",
        img: linkedinImg,
        link: "https://www.linkedin.com/in/sanchay-kumar-singh-a48155297/",
    },
    {
        name: "GitHub",
        img: githubImg,
        link: "https://github.com/Sanchay-Kumar-Singh",
    },
    {
        name: "LeetCode",
        img: leetcodeImg,
        link: "https://leetcode.com/u/Sanchay_Kumar_Singh/",
    },
];

/* =========================================================
   TECHNICAL DEMONSTRATIONS
   Only this section is updated
   ========================================================= */

const technicalDemonstrations = [
    {
        name: "File Handling",
        description:
            "Demonstration of file handling using Node.js fs module, including create, write, read, append, rename, copy, and delete operations.",
        img: "/technical/file-handling.png",
        driveId: "1_E65dtolccVqL36JV7yHgHuCtm-9Z11Z",
    },

    {
        name: "Fetching API",
        description:
            "Demonstration of fetching API data in React.js using Fetch API and Axios with asynchronous operations and dynamic UI updates.",
        img: "/technical/fetching-api.png",
        driveId: "1MBbX5aGJg2iL5BMsBsjHeB9l4mfQx-Gb",
    },

    {
        name: "CRUD Operations",
        description:
            "Complete CRUD operation demonstration using Node.js, Express.js, MongoDB, and REST APIs.",
        img: "/technical/crud-operation.png",
        driveId: "1J3gcAnQWX9GyqWqBBWybnLvAMLxqpslA",
    },
];

export const ProjectsSection = () => {
    const [showAll, setShowAll] = useState(false);
    const [activeFilter, setActiveFilter] = useState("All");
    const [hoveredProject, setHoveredProject] = useState(null);

    /* NEW:
       Selected technical demonstration */
    const [selectedDemo, setSelectedDemo] = useState(null);

    /* Lock page scrolling whenever video modal is open */
    useEffect(() => {
        if (selectedDemo) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }

        return () => {
            document.body.style.overflow = "";
        };
    }, [selectedDemo]);

    const filteredProjects =
        activeFilter === "All"
            ? projects
            : projects.filter((p) => p.category === activeFilter);

    const displayedProjects = showAll
        ? filteredProjects
        : filteredProjects.slice(0, 6);

    const categories = ["All", ...new Set(projects.map((p) => p.category))];

    const ProjectHighlights = ({ highlights }) => (
        <div className="space-y-2">
            {highlights.map((h, i) => (
                <div
                    key={i}
                    className="flex items-center gap-2 text-sm text-white"
                >
                    <div className="w-1.5 h-1.5 rounded-full" />
                    {h}
                </div>
            ))}
        </div>
    );

    return (
        <>
            <section
                id="projects"
                className="relative min-h-screen py-20 md:py-32 md:-mt-60"
            >
                <div className="container mx-auto sm:px-6 max-w-7xl">

                    {/* Header */}
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-1 px-6 py-4 rounded-full border border-indigo-400/80 text-indigo-400 text-sm font-medium mb-6">
                            <Sparkles className="h-4 w-4" />
                            My Projects
                        </div>

                        <h2 className="text-4xl sm:text-5xl md:text-6xl text-white font-bold mb-6">
                            Project
                            <span className="text-indigo-400 block">
                                Portfolio
                            </span>
                        </h2>

                        <p className="max-w-2xl mx-auto text-white text-lg">
                            A collection of projects I've built to showcase my
                            skills in full-stack development and modern web
                            technologies.
                        </p>
                    </div>

                    {/* Filters */}
                    <div className="flex justify-center mb-12">
                        <div className="flex flex-wrap justify-center gap-2">
                            {categories.map((cat) => (
                                <button
                                    key={cat}
                                    onClick={() => {
                                        setActiveFilter(cat);
                                        setShowAll(false);
                                    }}
                                    className={`px-6 py-3 rounded-full text-sm font-medium border transition-all ${
                                        activeFilter === cat
                                            ? "bg-indigo-400 text-white border-slate-600"
                                            : "bg-transparent text-white border-border hover:text-indigo-500"
                                    }`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Projects Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
                        {displayedProjects.map((project) => (
                            <div
                                key={project.id}
                                className="group bg-background border border-spacing-0.5 border-gray-100/30 rounded-2xl shadow-lg hover:shadow-xl overflow-hidden transition-all flex flex-col"
                                onMouseEnter={() =>
                                    setHoveredProject(project.id)
                                }
                                onMouseLeave={() =>
                                    setHoveredProject(null)
                                }
                            >
                                {/* Image */}
                                <div className="relative h-48 overflow-hidden">
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="h-full w-full object-cover group-hover:scale-105 transition-all duration-700"
                                    />

                                    {/* Status */}
                                    <div className="absolute top-3 right-3">
                                        <span
                                            className={`px-3 py-1 text-xs rounded-full border backdrop-blur-sm ${
                                                project.status === "Live"
                                                    ? "bg-emerald-500/20 text-emerald-600 border-emerald-500/30"
                                                    : "bg-amber-500/20 text-amber-600 border-amber-500/30"
                                            }`}
                                        >
                                            {project.status}
                                        </span>
                                    </div>

                                    {/* Category */}
                                    <div className="absolute top-3 left-3">
                                        <span
                                            className={`px-3 py-1 text-xs rounded-full border backdrop-blur-sm ${
                                                categoryColors[
                                                    project.category
                                                ] || ""
                                            }`}
                                        >
                                            {project.category}
                                        </span>
                                    </div>

                                    {/* Hover Actions */}
                                    <div
                                        className={`absolute inset-0 bg-black/50 flex items-center justify-center gap-4 transition-opacity ${
                                            hoveredProject === project.id
                                                ? "opacity-100"
                                                : "opacity-0"
                                        }`}
                                    >
                                        <a
                                            href={project.githubUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="p-3 rounded-full bg-white/20 text-white border border-white/30 hover:bg-white/30 transition"
                                        >
                                            <Code size={20} />
                                        </a>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="p-6 flex flex-col flex-1">
                                    <div className="flex items-start justify-between mb-3">
                                        <h3 className="text-xl font-bold text-white">
                                            {project.title}
                                        </h3>

                                        {project.featured && (
                                            <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-amber-500/20 text-amber-600 text-xs font-medium border border-amber-500/30">
                                                <Star
                                                    size={12}
                                                    className="fill-amber-500"
                                                />
                                                Featured
                                            </div>
                                        )}
                                    </div>

                                    <p className="text-white text-sm mb-4 flex-1">
                                        {project.description}
                                    </p>

                                    <ProjectHighlights
                                        highlights={project.highlights}
                                    />

                                    <div className="flex flex-wrap gap-2 my-4">
                                        {project.tags.map((tag, i) => (
                                            <span
                                                key={i}
                                                className="px-3 py-1 rounded-lg text-indigo-400 text-xs border border-white/20"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>

                                    {/* Buttons */}
                                    <div className="flex gap-3 pt-4 border-t border-indigo-300">
                                        <a
                                            href={project.demoUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className={`flex-1 flex items-center justify-center gap-2 py-2.5 text-sm rounded-lg ${
                                                project.demoUrl
                                                    ? "bg-indigo-400 text-white hover:bg-indigo-500/90"
                                                    : "bg-muted text-indigo-600 cursor-not-allowed"
                                            }`}
                                        >
                                            <Eye size={16} />
                                            {project.demoUrl
                                                ? "Live Demo"
                                                : "Coming Soon"}
                                        </a>

                                        <a
                                            href={project.githubUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center justify-center gap-2 py-2.5 px-4 text-sm text-white rounded-lg border border-border hover:border-indigo-400 hover:bg-indigo-600/5 transition"
                                        >
                                            <Github size={16} />
                                            Code
                                        </a>
                                    </div>
                                </div>

                                <div
                                    className={`h-1 w-full bg-linear-to-r ${project.accentColor}`}
                                />
                            </div>
                        ))}
                    </div>
                </div>

                <br />
                <br />
                <br />

                {/* Certificates */}
            <div
    id="certificates"
    className="w-full py-16 bg-transparent"
>
    <h2 className="text-center text-5xl font-bold mb-12 text-indigo-400">
        Certificates
    </h2>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 px-3 md:px-5 lg:px-6">

        {/* AI Certificate */}
        <div className="flex flex-col items-center w-full bg-white/5 backdrop-blur-xl p-3 rounded-2xl border border-white/10 shadow-lg hover:scale-[1.03] transition-all duration-300">

            <img
                src={ai}
                className="w-full h-60 object-cover rounded-xl mb-4"
                alt="Artificial Intelligence Certificate"
            />

            <p className="text-center text-white text-lg font-semibold pb-2">
                <span className="text-indigo-400 text-2xl font-bold">
                    LearnTrail
                </span>
                <br />
                Artificial Intelligence
            </p>
        </div>

        {/* IBM Certificate */}
        <div className="flex flex-col items-center w-full bg-white/5 backdrop-blur-xl p-3 rounded-2xl border border-white/10 shadow-lg hover:scale-[1.03] transition-all duration-300">

            <img
                src={data}
                className="w-full h-60 object-cover rounded-xl mb-4"
                alt="Data Science Tools Certificate"
            />

            <p className="text-center text-white text-lg font-semibold pb-2">
                <span className="text-indigo-400 text-2xl font-bold">
                    IBM
                </span>
                <br />
                Data Science Tools
            </p>
        </div>

        {/* TCS Certificate */}
        <div className="flex flex-col items-center w-full bg-white/5 backdrop-blur-xl p-3 rounded-2xl border border-white/10 shadow-lg hover:scale-[1.03] transition-all duration-300">

            <img
                src={tcs}
                className="w-full h-60 object-cover rounded-xl mb-4"
                alt="TCS Young Professional Certificate"
            />

            <p className="text-center text-white text-lg font-semibold pb-2">
                <span className="text-indigo-400 text-2xl font-bold">
                    TCS
                </span>
                <br />
                TCS - Young Professional
            </p>
        </div>

        {/* Java Certificate */}
        <div className="flex flex-col items-center w-full bg-white/5 backdrop-blur-xl p-3 rounded-2xl border border-white/10 shadow-lg hover:scale-[1.03] transition-all duration-300">

            <img
                src={java}
                className="w-full h-60 object-cover rounded-xl mb-4"
                alt="Java Programming Certificate"
            />

            <p className="text-center text-white text-lg font-semibold pb-2">
                <span className="text-indigo-400 text-2xl font-bold">
                    CodingNinjas
                </span>
                <br />
                Java Programming
            </p>
        </div>

    </div>
</div>
                {/* Professional Profiles */}
                <div className="py-16 px-4">
                    <h2 className="text-3xl md:text-5xl font-bold text-center mb-12 text-indigo-400">
                        Professional Profiles
                    </h2>

                    <div className="flex flex-col md:flex-row justify-center items-center gap-8">
                        {profiles.map((profile, index) => (
                            <div
                                key={index}
                                onClick={() =>
                                    window.open(profile.link, "_blank")
                                }
                                className="cursor-pointer bg-zinc-950 shadow-md rounded-2xl p-6 w-full max-w-sm text-center transform transition duration-300 hover:scale-105 hover:shadow-xl"
                            >
                                <div className="border-2 border-white rounded-xl p-3">
                                    <img
                                        src={profile.img}
                                        alt={profile.name}
                                        className="w-full h-60 object-contain"
                                    />
                                </div>

                                <h3 className="text-xl md:text-2xl font-bold text-white mt-5">
                                    {profile.name}
                                </h3>
                            </div>
                        ))}
                    </div>
                </div>

                {/* =====================================================
                    TECHNICAL DEMONSTRATIONS
                    ===================================================== */}

              <div className="py-12 sm:py-16 px-3 sm:px-4">

        {/* Section Heading */}
        <h2
            className="
                text-3xl
                sm:text-4xl
                md:text-5xl
                font-bold
                text-center
                mb-3
                sm:mb-4
                text-indigo-400
            "
        >
            Technical Demonstrations
        </h2>

        <p
            className="
                text-center
                text-white/80
                w-full
                max-w-2xl
                mx-auto
                mb-8
                sm:mb-12
                text-sm
                sm:text-base
                md:text-lg
                leading-relaxed
                px-2
            "
        >
            Practical demonstrations showcasing my understanding
            of backend, frontend, API integration, and database
            operations.
        </p>

        {/* =========================================================
            DEMONSTRATION CARDS
        ========================================================= */}

        <div
            className="
                grid
                grid-cols-1
                sm:grid-cols-2
                lg:grid-cols-3
                gap-5
                sm:gap-6
                lg:gap-8
                w-full
                max-w-7xl
                mx-auto
            "
        >
            {technicalDemonstrations.map((demo, index) => (
                <div
                    key={index}
                    onClick={() => {
                        if (demo.driveId || demo.videoUrl) {
                            setSelectedDemo(demo);
                        }
                    }}
                    className={`
                        group
                        ${
                            demo.driveId || demo.videoUrl
                                ? "cursor-pointer"
                                : "cursor-not-allowed"
                        }
                        bg-zinc-950
                        shadow-md
                        rounded-xl
                        sm:rounded-2xl
                        p-3
                        sm:p-5
                        md:p-6
                        w-full
                        text-center
                        transform
                        transition-all
                        duration-300
                        hover:scale-[1.02]
                        sm:hover:scale-105
                        hover:shadow-xl
                        border
                        border-white/10
                        hover:border-indigo-400/50
                    `}
                >

                    {/* =================================================
                        IMAGE CONTAINER
                    ================================================= */}

                    <div
                        className="
                            relative
                            w-full
                            overflow-hidden
                            rounded-lg
                            sm:rounded-xl
                            border-2
                            border-white/10
                            bg-zinc-900
                        "
                    >
                        <img
                            src={demo.img}
                            alt={demo.name}
                            className="
                                w-full
                                h-48
                                sm:h-52
                                md:h-60
                                object-cover
                                p-2
                                sm:p-3
                                md:p-4
                                transition-transform
                                duration-500
                                group-hover:scale-105
                            "
                        />

                        {/* Dark Hover Overlay */}
                        <div
                            className="
                                absolute
                                inset-0
                                bg-black/0
                                group-hover:bg-black/50
                                transition-all
                                duration-300
                                flex
                                items-center
                                justify-center
                            "
                        >

                            {/* Play Button */}
                            <div
                                className="
                                    w-11
                                    h-11
                                    sm:w-14
                                    sm:h-14
                                    md:w-16
                                    md:h-16
                                    rounded-full
                                    bg-indigo-500/90
                                    flex
                                    items-center
                                    justify-center
                                    opacity-0
                                    scale-75
                                    group-hover:opacity-100
                                    group-hover:scale-100
                                    transition-all
                                    duration-300
                                    shadow-lg
                                "
                            >
                                <Play
                                    size={18}
                                    className="
                                        sm:w-6
                                        sm:h-6
                                        md:w-7
                                        md:h-7
                                        text-white
                                        ml-0.5
                                        sm:ml-1
                                        fill-white
                                    "
                                />
                            </div>
                        </div>

                        {/* Video Label */}
                        <div
                            className="
                                absolute
                                bottom-2
                                left-2
                                sm:bottom-3
                                sm:left-3
                                px-2
                                sm:px-3
                                py-1
                                sm:py-1.5
                                rounded-full
                                bg-black/70
                                backdrop-blur-sm
                                text-white
                                text-[10px]
                                sm:text-xs
                                font-medium
                                flex
                                items-center
                                gap-1
                                sm:gap-2
                            "
                        >
                            <Play
                                size={9}
                                className="
                                    sm:w-3
                                    sm:h-3
                                    fill-white
                                "
                            />

                            <span>
                                Watch Demonstration
                            </span>
                        </div>
                    </div>

                    {/* =================================================
                        TITLE
                    ================================================= */}

                    <h3
                        className="
                            text-lg
                            sm:text-xl
                            md:text-2xl
                            font-bold
                            text-white
                            mt-4
                            sm:mt-5
                            line-clamp-2
                        "
                    >
                        {demo.name}
                    </h3>

                    {/* =================================================
                        DESCRIPTION
                    ================================================= */}

                    <p
                        className="
                            text-white/70
                            text-xs
                            sm:text-sm
                            mt-2
                            sm:mt-3
                            leading-relaxed
                            line-clamp-3
                        "
                    >
                        {demo.description}
                    </p>

                    {/* =================================================
                        WATCH BUTTON
                    ================================================= */}

                    <div
                        className="
                            mt-4
                            sm:mt-5
                            inline-flex
                            items-center
                            justify-center
                            gap-1.5
                            sm:gap-2
                            px-4
                            sm:px-5
                            py-2
                            sm:py-2.5
                            rounded-lg
                            bg-indigo-400
                            text-white
                            text-xs
                            sm:text-sm
                            font-medium
                            group-hover:bg-indigo-500
                            transition-all
                            duration-300
                        "
                    >
                        <Play
                            size={13}
                            className="
                                sm:w-4
                                sm:h-4
                                fill-white
                            "
                        />

                        Watch Video
                    </div>
                </div>
            ))}
        </div>
    </div>
            </section>

            {/* =========================================================
                VIDEO MODAL
                ========================================================= */}

           {selectedDemo && (
    <div
        className="
            fixed
            inset-0
            z-[9999]
            flex
            items-center
            justify-center
            bg-black/90
            backdrop-blur-md
            p-0
            sm:p-3
            md:p-6
        "
        onClick={() => setSelectedDemo(null)}
    >

        {/* =====================================================
            MODAL CONTAINER
        ===================================================== */}

        <div
            className="
                relative
                w-full
                h-full
                sm:h-auto
                sm:max-h-[96vh]
                sm:max-w-4xl
                md:max-w-5xl
                bg-zinc-950
                sm:border
                border-white/10
                sm:rounded-xl
                md:rounded-2xl
                shadow-2xl
                overflow-hidden
                flex
                flex-col
            "
            onClick={(e) => e.stopPropagation()}
        >

            {/* =================================================
                MODAL HEADER
            ================================================= */}

            <div
                className="
                    flex
                    items-center
                    justify-between
                    gap-3
                    px-3
                    py-2.5
                    sm:px-4
                    sm:py-3
                    md:px-5
                    md:py-4
                    border-b
                    border-white/10
                    shrink-0
                "
            >

                {/* Title */}
                <div className="min-w-0 flex-1">

                    <h3
                        className="
                            text-sm
                            sm:text-base
                            md:text-xl
                            font-bold
                            text-white
                            truncate
                        "
                    >
                        {selectedDemo.name}
                    </h3>

                    <p
                        className="
                            text-[10px]
                            sm:text-xs
                            md:text-sm
                            text-white/50
                            mt-0.5
                            sm:mt-1
                        "
                    >
                        Technical Demonstration
                    </p>

                </div>

                {/* =================================================
                    CLOSE BUTTON
                ================================================= */}

                <button
                    onClick={() => setSelectedDemo(null)}
                    className="
                        shrink-0
                        w-8
                        h-8
                        sm:w-9
                        sm:h-9
                        md:w-10
                        md:h-10
                        rounded-full
                        flex
                        items-center
                        justify-center
                        bg-white/10
                        hover:bg-red-500/80
                        text-white
                        transition-all
                        duration-300
                    "
                    aria-label="Close video"
                >
                    <X
                        size={16}
                        className="
                            sm:w-[18px]
                            sm:h-[18px]
                            md:w-[21px]
                            md:h-[21px]
                        "
                    />
                </button>

            </div>


            {/* =================================================
                VIDEO AREA
            ================================================= */}

            <div
                className="
                    w-full
                    bg-black
                    p-1.5
                    sm:p-2
                    md:p-4
                    shrink-0
                "
            >

                {selectedDemo.driveId ? (

                    /* ================================
                       GOOGLE DRIVE VIDEO
                    ================================= */

                    <div
                        className="
                            relative
                            w-full
                            aspect-video
                            overflow-hidden
                            rounded-md
                            sm:rounded-lg
                            md:rounded-xl
                            bg-black
                            border
                            border-white/10
                        "
                    >
                        <iframe
                            src={`https://drive.google.com/file/d/${selectedDemo.driveId}/preview`}
                            title={selectedDemo.name}
                            className="
                                absolute
                                inset-0
                                w-full
                                h-full
                                border-0
                            "
                            allow="autoplay; fullscreen"
                            allowFullScreen
                            frameBorder="0"
                        />
                    </div>

                ) : selectedDemo.videoUrl ? (

                    /* ================================
                       NORMAL VIDEO
                    ================================= */

                    <div
                        className="
                            relative
                            w-full
                            aspect-video
                            overflow-hidden
                            rounded-md
                            sm:rounded-lg
                            md:rounded-xl
                            bg-black
                            border
                            border-white/10
                        "
                    >
                        <video
                            src={selectedDemo.videoUrl}
                            controls
                            autoPlay
                            playsInline
                            className="
                                absolute
                                inset-0
                                w-full
                                h-full
                                object-contain
                            "
                        />
                    </div>

                ) : (

                    /* ================================
                       VIDEO NOT AVAILABLE
                    ================================= */

                    <div
                        className="
                            w-full
                            aspect-video
                            flex
                            items-center
                            justify-center
                            text-white/60
                            text-xs
                            sm:text-sm
                        "
                    >
                        Video coming soon
                    </div>

                )}

            </div>


            {/* =================================================
                BOTTOM INFORMATION
            ================================================= */}

            <div
                className="
                    px-3
                    py-3
                    sm:px-4
                    sm:py-4
                    md:px-5
                    md:py-4
                    border-t
                    border-white/10
                    overflow-y-auto
                    flex-1
                "
            >

                {/* Description */}

                <p
                    className="
                        text-white/70
                        text-xs
                        sm:text-sm
                        leading-relaxed
                    "
                >
                    {selectedDemo.description}
                </p>


                {/* Close Button */}

                <div
                    className="
                        flex
                        justify-end
                        mt-3
                        sm:mt-4
                    "
                >
                    <button
                        onClick={() => setSelectedDemo(null)}
                        className="
                            w-full
                            sm:w-auto
                            px-4
                            sm:px-5
                            py-2
                            rounded-lg
                            bg-indigo-400
                            hover:bg-indigo-500
                            text-white
                            text-xs
                            sm:text-sm
                            font-medium
                            transition-all
                        "
                    >
                        Close
                    </button>
                </div>

            </div>

        </div>
    </div>
)}
        </>
    );
};