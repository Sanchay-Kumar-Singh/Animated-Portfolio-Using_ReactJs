import React from "react";
import { useRef } from "react";
import { Mail, Download, Briefcase, Code, MousePointerClick } from "lucide-react";
import sanchay from "../assets/sanchay.png";
import { motion } from "framer-motion";

export default function HeroSection() {
  const ref = useRef(null);

  // const handleViewResume = () => {
  //   window.open("/Sanchay_Kumar_Singh_Resume(2026).pdf", "_blank", "noopener,noreferrer");
  // };
  const handleViewResume = () => {
  window.open(
    "/Sanchay_Kumar_Singh_Resume(2026).pdf",
    "_blank",
    "noopener,noreferrer"
  );
};
  

  return (
    <div className="w-full min-h-screen text-white flex items-center px-6 py-12 md:py-20 md:-mt-10" id="hero">
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center md:ml-33 md:mr-33">
 

        {/* LEFT TEXT SECOND ON MOBILE */}
        <div className="order-2 md:order-1 space-y-6">
          {/* Top Badge */}
          <div className="inline-flex items-center text-indigo-400 gap-2 text-center md:text-left px-4 py-2 bg-indigo-400/10 border text-sm font-medium mb-8 -mt-2 md:mt-0 backdrop-blur-sm">
            <Briefcase className="h-4 w-4" /> Currently Accepting new Opportunities
          </div>

          {/* Main Heading */}
          <motion.h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-center md:text-left font-bold leading-tight tracking-tight">
            <span className="block text-white -mt-2 md:mt-0">
              I'm&nbsp;Sanchay Kumar Singh
            </span>

            <motion.span
              className="text-6xl block bg-linear-to-r from-white via-indigo-600 to-pink-400 text-center sm:text-left bg-clip-text text-transparent mt-6 md:mt-2"
              animate={{ backgroundPosition: ["0%", "100%", "0%"] }}
              transition={{ duration: 8, repeat: Infinity }}
              style={{ backgroundSize: "200% 100%" }}
            >
              Full-Stack Developer
            </motion.span>
          </motion.h1>

          {/* Description */}
          <p className="text-lg sm:text-xl text-white mt-6 leading-relaxed max-w-2xl text-center sm:text-left">
            Passionate about
            <span className="text-indigo-500 font-semibold">
              {" "}
              crafting responsive, user-centric websites{" "}
            </span>
            and growing as a developer while contributing to innovative projects.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mt-8">
            <motion.a
              href="#projects"
              className="px-8 py-4 rounded-xl bg-linear-to-r from-white via-indigo-600 to-pink-200 text-white font-semibold shadow-lg flex items-center gap-3"
              animate={{ backgroundPosition: ["0%", "100%", "0%"] }}
              transition={{ duration: 8, repeat: Infinity }}
              style={{ backgroundSize: "200% 100%" }}
            >
              <Code className="h-4 w-4" /> View Case Studies
            </motion.a>

            <a
              href="#contact"
              className="px-8 py-4 rounded-xl border text-white font-semibold backdrop-blur-sm flex items-center gap-3"
            >
              <Mail className="h-4 w-4" /> Technical Interview
            </a>

            <button
              onClick={handleViewResume}
              className="px-6 py-4 rounded-xl border text-white font-semibold backdrop-blur-sm flex items-center gap-2"
            >
              <Download className="h-4 w-4" /> View Resume
            </button>
          </div>

          <div className="mt-6 text-sm text-white text-center sm:text-left">
            🚀{" "}
            <span className="text-indigo-400 font-semibold">
              Available Immediately
            </span>{" "}
            for Frontend & Full-Stack Developer Roles
          </div>
        </div>
               {/* RIGHT IMAGE FIRST ON MOBILE */}
        <div className="order-1 md:order-2 flex justify-center md:justify-end">
          <div className="sm:w-100 w-60 h-75 sm:h-full -mt-5 sm:mt-0 rounded-2xl overflow-hidden shadow-2xl bg-black/10 max-w-xs sm:max-w-sm md:max-w-md">
            <img
              src={sanchay}
              alt="Sanchay Kumar Singh"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
           <div className="absolute bottom-1 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center ">
        <div className="text-xs text-indigo-400 mb-5 flex items-center gap-2 px-4 py-2 rounded-full  backdrop-blur-sm border border-border shadow-lg">
          <MousePointerClick className="h-3 w-3" />
           <span>Explore Technical Portfolio</span>
        </div>

        <div className="w-5 h-8 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-2 bg-white rounded-full mt-2" />
        </div>
      </div>
      </div>
    </div>
  );
}
