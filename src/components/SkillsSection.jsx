import { useState } from "react";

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
import clearkIcon from "../assets/icons/cleark.png";
import SQLIcon from "../assets/icons/sql.png";
import MySQLIcon from "../assets/icons/mysql.png";

const skills = [
  { name: "HTML5", level: 95, category: "frontend", icon: "html" },
  { name: "CSS3", level: 90, category: "frontend", icon: "css" },
  { name: "JavaScript", level: 85, category: "frontend", icon: "javascript" },
  { name: "Tailwind CSS", level: 80, category: "frontend", icon: "tailwind" },
  { name: "React", level: 85, category: "frontend", icon: "react" },

  { name: "Node.js", level: 82, category: "backend", icon: "nodejs" },
  { name: "Express", level: 80, category: "backend", icon: "express" },
  { name: "MongoDB", level: 78, category: "backend", icon: "mongodb" },
  { name: "MySql", level: 90, category: "backend", icon: "mysql" },

  { name: "Git", level: 90, category: "tools", icon: "git" },
  { name: "GitHub", level: 90, category: "tools", icon: "github" },
  { name: "Firebase", level: 80, category: "tools", icon: "firebase" },
  { name: "VS Code", level: 95, category: "tools", icon: "vscode" },
  { name: "Clerk", level: 90, category: "tools", icon: "cleark" },
];

const categories = [
  { id: "all", label: "All Skills", color: "bg-gradient-to-r from-purple-500 to-pink-500" },
  { id: "frontend", label: "Frontend", color: "bg-gradient-to-r from-blue-500 to-cyan-500" },
  { id: "backend", label: "Backend", color: "bg-gradient-to-r from-green-500 to-emerald-500" },
  { id: "tools", label: "Tools", color: "bg-gradient-to-r from-orange-500 to-yellow-500" },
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
  cleark: clearkIcon,
  sql: SQLIcon,
  mysql: MySQLIcon,
};

const SkillBar = ({ level }) => (
  <div className="w-full h-3 bg-secondary/20 rounded-full overflow-hidden">
    <div
      style={{ width: `${level}%` }}
      className={`h-full transition-all duration-1000 rounded-full ${
        level > 75
          ? "bg-linear-to-r from-green-400 to-emerald-500"
          : level > 50
          ? "bg-linear-to-r from-yellow-400 to-amber-500"
          : "bg-linear-to-r from-red-400 to-pink-500"
      }`}
    ></div>
  </div>
);

// CSS infinite scroll effect (pure CSS)
const InfiniteScrollSkills = ({ skills }) => {
  const duplicatedSkills = [...skills, ...skills, ...skills];

  return (
    <div className="overflow-hidden py-8">
      <div className="flex gap-8 mb-8 animate-scroll-left">
        {duplicatedSkills.map((skill, index) => (
          <div key={`${skill.name}-${index}`} className="shrink-0 flex flex-col items-center gap-2">
            <div className="w-16 h-16 rounded-full bg-card border-2 border-purple-400/50 flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
              <img src={iconImages[skill.icon]} alt={skill.name} className="w-8 h-8 object-contain" />
            </div>
            <span className="text-sm font-medium text-center text-white">{skill.name}</span>
          </div>
        ))}
      </div>

      <div className="flex gap-8 animate-scroll-right">
        {duplicatedSkills.reverse().map((skill, index) => (
          <div key={`${skill.name}-rev-${index}`} className="shrink-0 flex flex-col items-center gap-2">
            <div className="w-16 h-16 rounded-full bg-card border-2 border-purple-400/50 flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
              <img src={iconImages[skill.icon]} alt={skill.name} className="w-8 h-8 object-contain" />
            </div>
            <span className="text-sm font-medium text-center text-white">{skill.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export const SkillsSection = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredSkills =
    activeCategory === "all"
      ? skills
      : skills.filter((skill) => skill.category === activeCategory);

  return (
    <section id="skills" className="py-28 px-4 bg-linear-to-br from-background via-secondary/5 to-background md:-mt-30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-clip-text bg-linear-to-r text-indigo-400">
            My Skills
          </h2>
          <p className="text-white max-w-2xl mx-auto text-lg">
            Technologies I've mastered and my proficiency levels
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-2.5 rounded-full font-medium border border-transparent hover:shadow-lg transition ${
                activeCategory === category.id
                  ? `${category.color} text-white shadow-md`
                  : "bg-secondary/50 text-white hover:bg-secondary/70"
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {activeCategory === "all" ? (
          <InfiniteScrollSkills skills={skills} />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSkills.map((skill) => (
              <div
                key={skill.name}
                className="bg-card p-6 rounded-2xl border border-white/30 hover:border-white/50 transition-all duration-300 shadow-sm hover:shadow-lg group"
              >
                <div className="flex items-start gap-4 mb-5">
                  <div className="w-12 h-12 rounded-full bg-card border-2 border-white flex items-center justify-center">
                    <img src={iconImages[skill.icon]} alt={skill.name} className="w-6 h-6" />
                  </div>

                  <div className="flex-1">
                    <div className="flex justify-between items-center mb-2">
                      <h3 className="font-semibold text-white  transition-colors">
                        {skill.name}
                      </h3>

                      <span
                        className={`text-sm font-medium px-2 py-1 rounded-full ${
                          skill.level > 75
                            ? "bg-emerald-500/10 text-emerald-500"
                            : skill.level > 50
                            ? "bg-amber-500/10 text-amber-500"
                            : "bg-pink-500/10 text-pink-500"
                        }`}
                      >
                        {skill.level}%
                      </span>
                    </div>

                    <SkillBar level={skill.level} />
                    <div className="mt-2 flex justify-between text-xs text-white">
                      <span>Basic</span>
                      <span>Advanced</span>
                      <span>Expert</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
