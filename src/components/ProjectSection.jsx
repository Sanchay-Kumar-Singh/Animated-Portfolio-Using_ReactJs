import { Github, Star, Code, Sparkles, Eye } from "lucide-react";
import { useState, useRef } from "react";
import ai from '../assets/certificates/ai.png'
import data from '../assets/certificates/data.png'
import tcs from '../assets/certificates/tcs.png'
import java from '../assets/certificates/java.png'
import linkedinImg from "../assets/image.png";
import githubImg from "../assets/image3.png";
import leetcodeImg from "../assets/image2.png";


const projects = [
    {
        id: 8,
        title: "Real-Time News Website",
        category: "Real-Time News Website",
        description:
            "Built a responsive news website that fetches real-time news using APIs. Implemented clean UI, dynamic search, and category filters for a smooth user experience.",
        image: "/projects/project8.png",
        video: "/projects/videos/genaxix-demo.mp4",
        tags: ["HTML5", "CSS3", "JavaScript(ES6+)", "Google Gemini News API"],
        demoUrl: "https://news-website-build-using-javascript.vercel.app/",
        githubUrl:
            "https://github.com/Sanchay-Kumar-Singh/Real-Time-News-Website_Using_Javascript.git",
        featured: true,
        accentColor: "from-slate-500 to-purple-600",
        status: "Live",
        highlights: ["◉ Real-time news fetching using APIs"],
    },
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
        highlights: ["◉ Code Execution & Preview "],
    },
    {
        id: 3,
        title: "Grocery Web Application",
        category: "Grocery Web Application",
        description:
            "A responsive grocery web app built for everyday needs. Features product listings, shopping cart, and a smooth checkout experience with a modern UI.",
        image: "/projects/project3.png",
        video: "/projects/videos/blogni-demo.mp4",
        tags: ["React.js", "Tailwind CSS", "Mock API", "Custom Authentication"],
        demoUrl: "https://grocery-delivery-web-app.vercel.app/",
        githubUrl:
            "https://github.com/Sanchay-Kumar-Singh/Grocery-Delivery_Web_App.git",
        accentColor: "from-amber-500 to-orange-600",
        status: "Live",
        highlights: ["◉ Shopping cart with smooth checkout flow"],
    },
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
        tags: ["React.js", "Tailwind CSS", "Node.js", "Express.js", "JWT Authentication", "MonogoDb"],
        demoUrl: "https://github.com/Sanchay-Kumar-Singh/Finance-Expense_Tracker_Web_App_Using-MERN_STACK.git",
        githubUrl: "https://github.com/Sanchay-Kumar-Singh/Finance-Expense_Tracker_Web_App_Using-MERN_STACK.git",
        featured: true,
        accentColor: "from-blue-500 to-cyan-600",
        status: "Live",
        highlights: ["◉ Track and Save"],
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
};
const profiles = [
    {
        name: "LinkedIn",
        img: "src/assets/image.png",   // replace with your image path
        link: "https://www.linkedin.com/in/sanchay-kumar-singh-a48155297/",
    },
    {
        name: "GitHub",
        img: "src/assets/image3.png",
        link: "https://github.com/Sanchay-Kumar-Singh",
    },
    {
        name: "LeetCode",
        img: "src/assets/image2.png",
        link: "https://leetcode.com/u/Sanchay_Kumar_Singh/",
    },
];

export const ProjectsSection = () => {
    const [showAll, setShowAll] = useState(false);
    const [activeFilter, setActiveFilter] = useState("All");
    const [hoveredProject, setHoveredProject] = useState(null);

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
                    <div className="w-1.5 h-1.5  rounded-full" />
                    {h}
                </div>
            ))}
        </div>
    );

    return (
        <section
            id="projects"
            className="relative min-h-screen py-20 md:py-32  md:-mt-30 "
        >
            <div className="container mx-auto  sm:px-6 max-w-7xl">
                {/* Header */}
                <div className="text-center mb-16">
                    <div className="inline-flex items-center gap-1 px-6  py-4 rounded-full  border  border-indigo-400/80 text-indigo-400 text-sm  font-medium mb-6">
                        <Sparkles className="h-4 w-4 " />
                        My Projects
                    </div>

                    <h2 className="text-4xl sm:text-5xl md:text-6xl text-white font-bold mb-6">
                        Project <span className="text-indigo-400 block">Portfolio</span>
                    </h2>

                    <p className="max-w-2xl mx-auto text-white text-lg">
                        A collection of projects I've built to showcase my skills in
                        full-stack development and modern web technologies.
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
                                className={`px-6 py-3 rounded-full text-sm font-medium border transition-all ${activeFilter === cat
                                    ? "bg-indigo-400 text-white border-slate-600"
                                    : "bg-transparent text-white border-border hover:text-indigo-500 "
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8 ">
                    {displayedProjects.map((project) => (
                        <div
                            key={project.id}
                            className="group bg-background border border-spacing-0.5  border-gray-100/30  rounded-2xl shadow-lg hover:shadow-xl overflow-hidden transition-all flex flex-col  "
                            onMouseEnter={() => setHoveredProject(project.id)}
                            onMouseLeave={() => setHoveredProject(null)}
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
                                        className={`px-3 py-1 text-xs rounded-full border backdrop-blur-sm ${project.status === "Live"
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
                                        className={`px-3 py-1 text-xs rounded-full border backdrop-blur-sm ${categoryColors[project.category]}`}
                                    >
                                        {project.category}
                                    </span>
                                </div>

                                {/* Hover Actions */}
                                <div
                                    className={`absolute inset-0 bg-black/50 flex items-center justify-center gap-4 transition-opacity ${hoveredProject === project.id
                                        ? "opacity-100"
                                        : "opacity-0"
                                        }`}
                                >
                                    <a
                                        href={project.githubUrl}
                                        target="_blank"
                                        className="p-3 rounded-full bg-white/20 text-white border border-white/30 hover:bg-white/30 transition"
                                    >
                                        <Code size={20} />
                                    </a>
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-6 flex flex-col flex-1 ">
                                <div className="flex items-start justify-between mb-3">
                                    <h3 className="text-xl font-bold text-white">{project.title}</h3>

                                    {project.featured && (
                                        <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-amber-500/20 text-amber-600 text-xs font-medium border border-amber-500/30">
                                            <Star size={12} className="fill-amber-500" /> Featured
                                        </div>
                                    )}
                                </div>

                                <p className="text-white text-sm mb-4 flex-1 text-">
                                    {project.description}
                                </p>

                                <ProjectHighlights highlights={project.highlights} />

                                <div className="flex flex-wrap gap-2 my-4">
                                    {project.tags.map((tag, i) => (
                                        <span
                                            key={i}
                                            className="px-3 py-1 rounded-lg  text-indigo-400 text-xs border border-white/20"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                {/* Buttons */}
                                <div className="flex gap-3 pt-4 border-t  border-indigo-300">
                                    <a
                                        href={project.demoUrl}
                                        target="_blank"
                                        className={`flex-1 flex items-center  justify-center gap-2 py-2.5 text-sm rounded-lg ${project.demoUrl
                                            ? "bg-indigo-400 text-white hover:bg-indigo-500/90"
                                            : "bg-muted text-indigo-600 cursor-not-allowed"
                                            }`}
                                    >
                                        <Eye size={16} />
                                        {project.demoUrl ? "Live Demo" : "Coming Soon"}
                                    </a>

                                    <a
                                        href={project.githubUrl}
                                        target="_blank"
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
            <br /><br /><br />
            <div id="certificates" class="w-full py-16 bg-transparent">

                <h2 class="text-center text-5xl font-bold mb-12 text-indigo-400">Certificates</h2>
                <div class="grid grid-cols-1 sm:grid-cols-2   lg:grid-cols-4 gap-2 md:ml-20 md:mr-20">

                    <div class="flex flex-col items-center bg-white/5 backdrop-blur-xl p-6 rounded-2xl border border-white/10 shadow-lg hover:scale-105 transition-all duration-300">
                        <img src={ai} class="md:h-60 md:w-82 object-cover rounded-lg mb-4" />
                        <p class="text-center text-white text-lg font-semibold"><span className="text-indigo-400 text-2xl font-bold">LearnTrail</span> <br />Artificial Intelligence</p>
                    </div>

                    <div class="flex flex-col items-center bg-white/5 backdrop-blur-xl p-6 rounded-2xl border border-white/10 shadow-lg hover:scale-105 transition-all duration-300">
                        <img src={data} class="md:h-60 md:w-82 object-cover rounded-lg mb-4" />
                        <p class="text-center text-white text-lg font-semibold"> <span className="text-indigo-400 text-2xl font-bold">IBM</span><br />Data Science Tools</p>
                    </div>

                    <div class="flex flex-col items-center bg-white/5 backdrop-blur-xl p-6 rounded-2xl border border-white/10 shadow-lg hover:scale-105 transition-all duration-300">
                        <img src={tcs} class="md:h-60 md:w-82 object-cover rounded-lg mb-4" />
                        <p class="text-center text-white text-lg font-semibold"><span className="text-indigo-400 text-2xl font-bold">TCS</span><br />TCS - Young Professiona</p>
                    </div>
                    <div class="flex flex-col items-center bg-white/5 backdrop-blur-xl p-6 rounded-2xl border border-white/10 shadow-lg hover:scale-105 transition-all duration-300">
                        <img src={java} class="md:h-60 md:w-82 object-cover rounded-lg mb-4" />
                        <p class="text-center text-white text-lg font-semibold"><span className="text-indigo-400 text-2xl font-bold">CodingNinjas </span><br />Java Programming </p>
                    </div>

                </div>

            </div>
  <div className="py-16">
  <h2 className="text-3xl md:text-5xl font-bold text-center mb-12 text-indigo-400">
    Professional Profiles
  </h2>

  {/* Boxes */}
  <div className="flex flex-col md:flex-row justify-center items-center gap-10">
    {profiles.map((profile, index) => (
      <div
        key={index}
        onClick={() => window.open(profile.link, "_blank")}
        className="cursor-pointer bg-zinc-950 shadow-md rounded-2xl p-6 w-106 text-center
                   transform transition duration-300 hover:scale-105 hover:shadow-xl"
      >
        {/* Image */}
        <img
          src={profile.img}
          alt={profile.name}
          className="w-full h-74 object-contain border-2 border-white rounded-xl mb-5 p-3"
        />

        {/* Name */}
        <h3 className="text-2xl  font-bold text-white">
          {profile.name}
        </h3>
      </div>
    ))}
  </div>
</div>




        </section>
    );
};
