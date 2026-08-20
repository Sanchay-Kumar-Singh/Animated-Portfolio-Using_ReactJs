import { useState } from "react";

import SkillBallCluster from "./SkillBallCluster";

// Import your images
import htmlIcon from "../assets/icons/html.png";
import cssIcon from "../assets/icons/css.png";
import tailwind from "../assets/icons/tailwind.png";
import jsIcon from "../assets/icons/javascript.png";
import reactIcon from "../assets/icons/react.png";
import nodejsIcon from "../assets/icons/nodejs.png";
import expressIcon from "../assets/icons/express.png";
import mongodbIcon from "../assets/icons/mongodb.png";
import javaIcon from "../assets/icons/java.png";
import pythonIcon from "../assets/icons/python.png";
import gitIcon from "../assets/icons/git.png";
import githubIcon from "../assets/icons/github.png";
import dockerIcon from "../assets/icons/docker.png";
import firebaseIcon from "../assets/icons/firebase.png";
import vscodeIcon from "../assets/icons/vscode.png";
import clerkIcon from "../assets/icons/cleark.png";
import SQLIcon from "../assets/icons/sql.png";
import MySQLIcon from "../assets/icons/mysql.png";

// New icons
import bootstrapIcon from "../assets/icons/bootstrap.jpg";
import redisIcon from "../assets/icons/redis.png";
import postgresqlIcon from "../assets/icons/postgresql.png";

const skills = [
  // Tools
  { name: "Git", level: 90, category: "tools", icon: "git" },
  { name: "GitHub", level: 90, category: "tools", icon: "github" },
  { name: "Firebase", level: 80, category: "tools", icon: "firebase" },
  { name: "VS Code", level: 95, category: "tools", icon: "vscode" },
  { name: "Clerk", level: 90, category: "tools", icon: "clerk" },
  { name: "Docker", level: 75, category: "tools", icon: "docker" },

  // Backend & Databases
  { name: "Node.js", level: 82, category: "backend", icon: "nodejs" },
  { name: "Express", level: 80, category: "backend", icon: "express" },
  { name: "MongoDB", level: 78, category: "backend", icon: "mongodb" },
  { name: "MySQL", level: 90, category: "backend", icon: "mysql" },
  { name: "PostgreSQL", level: 80, category: "backend", icon: "postgresql" },
    { name: "Redis", level: 75, category: "backend", icon: "redis" },

  // Frontend
  { name: "HTML5", level: 95, category: "frontend", icon: "html" },
  { name: "CSS3", level: 90, category: "frontend", icon: "css" },
  { name: "JavaScript", level: 85, category: "frontend", icon: "javascript" },
  { name: "Bootstrap 5", level: 85, category: "frontend", icon: "bootstrap" },
  { name: "Tailwind CSS", level: 80, category: "frontend", icon: "tailwind" },
  { name: "React", level: 85, category: "frontend", icon: "react" },
];

const categories = [
  {
    id: "all",
    label: "All Skills",
    color: "bg-gradient-to-r from-purple-500 to-pink-500",
  },
  {
    id: "frontend",
    label: "Frontend",
    color: "bg-gradient-to-r from-blue-500 to-cyan-500",
  },
  {
    id: "backend",
    label: "Backend",
    color: "bg-gradient-to-r from-green-500 to-emerald-500",
  },
  {
    id: "tools",
    label: "Tools",
    color: "bg-gradient-to-r from-orange-500 to-yellow-500",
  },
];

const iconImages = {
  html: htmlIcon,
  css: cssIcon,
  javascript: jsIcon,
  tailwind: tailwind,
  react: reactIcon,
  nodejs: nodejsIcon,
  express: expressIcon,
  mongodb: mongodbIcon,
  java: javaIcon,
  python: pythonIcon,
  git: gitIcon,
  github: githubIcon,
  docker: dockerIcon,
  firebase: firebaseIcon,
  vscode: vscodeIcon,

  // Fixed Clerk
  clerk: clerkIcon,

  sql: SQLIcon,
  mysql: MySQLIcon,

  // New icons
  bootstrap: bootstrapIcon,
  redis: redisIcon,
  postgresql: postgresqlIcon,
};

export const SkillsSection = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredSkills =
    activeCategory === "all"
      ? skills
      : skills.filter((skill) => skill.category === activeCategory);

  return (
    <section id="skills" className="py-28 px-4 md:-mt-10">
      <div className="container mx-auto max-w-6xl">

        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-clip-text bg-linear-to-r text-indigo-400">
            My Skills
          </h2>

          <p className="text-white max-w-2xl mx-auto text-lg">
            Technologies I've mastered — move your cursor through the pile.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-2.5 rounded-full font-medium border border-transparent hover:shadow-lg transition ${
                activeCategory === category.id
                  ? `${category.color} text-white shadow-md`
                  : "text-white"
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* 
          key forces the physics world to remount
          whenever the filter changes
        */}
        <SkillBallCluster
          key={activeCategory}
          skills={filteredSkills}
          iconImages={iconImages}
        />

      </div>
    </section>
  );
};