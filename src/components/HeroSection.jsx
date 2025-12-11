import { useRef } from "react";
import {
  MousePointerClick,
  Code,
  Download,
  Briefcase,
  Mail,
} from "lucide-react";
import sanchay from "../assets/sanchay.png";
import { m, motion, useInView } from "framer-motion";

const HeroSection = () => {
  const ref = useRef(null);

  const handleViewResume = () => {
    window.open("/Sanchay_Kumar_Singh-Resume._.pdf", "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen md:-mt-10  flex items-center justify-center px-4 sm:px-6 lg:px-8 overflow-hidden bg-linear-to-br from-background via-background/95 to-primary/10"
      ref={ref}
    >
      {/* BACKGROUND GRID */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.1)_1px,transparent_1px)] bg-size-[80px_80px] mask-[radial-gradient(ellipse_60%_50%_at_50%_50%,black,transparent)]" />
        </div>

        {/* STATIC SHAPES (NO ANIMATION) */}
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute bg-linear-to-r from-primary/10 to-purple-500/10 rounded-lg"
            style={{
              width: Math.random() * 60 + 20 + "px",
              height: Math.random() * 60 + 20 + "px",
              left: Math.random() * 100 + "%",
              top: Math.random() * 100 + "%",
              rotate: Math.random() * 360,
            }}
          />
        ))}

        {/* STATIC BLUR SPOTS */}
        <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-linear-to-r from-primary/10 to-purple-600/10 blur-[100px]" />
        <div className="absolute bottom-20 right-10 w-72 h-72 rounded-full bg-linear-to-r from-cyan-400/10 to-emerald-500/10 blur-[100px]" />
      </div>

      {/* MAIN CONTENT */}
      <div className="container max-w-7xl mx-auto w-full mt-16 sm:mt-0 md:ml-20 md:mr-20" >
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-16 lg:gap-20 w-full">
          
          {/* LEFT CONTENT */}
          <div className="flex-1 text-center lg:text-left max-w-2xl mx-auto lg:mx-0 ">
            <div className="inline-flex items-center text-indigo-400 gap-2 px-4 py-2 bg-primary/10 border border-primary/20 text-sm font-medium mb-8 -mt-2 md:mt-0 backdrop-blur-sm">
              <Briefcase className="h-4 w-4 " /> Currently Accepting new Opportunities
            </div>
              <motion.h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight">
              <span className="block text-white -mt-2 md:mt-0">I'm&nbsp;Sanchay Kumar Singh</span>

              <motion.span
                className="text-6xl block  bg-linear-to-r from-primary via-indigo-600 to-pink-400 bg-clip-text text-transparent mt-6 md:mt-2"
                animate={{ backgroundPosition: ["0%", "100%", "0%"] }}
                transition={{ duration: 8, repeat: Infinity }}
                style={{ backgroundSize: "200% 100%" }}
              >
                Full-Stack Developer
              </motion.span>
            </motion.h1>

            <p className="text-lg sm:text-xl text-white mt-6 leading-relaxed max-w-2xl">
              Passionate about
              <span className="text-indigo-500 font-semibold"> crafting responsive, user-centric websites </span>
              and growing as a developer while contributing to innovative projects.
            </p>

            {/* BUTTONS */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mt-8">
              {/* <a
                href="#projects"
                className="px-8 py-4 rounded-xl bg-linear-to-r from-primary to-indigo-600 text-white font-semibold shadow-lg flex items-center gap-3"
              >
                <Code className="h-5 w-5" /> View Case Studies
              </a> */}

              <motion.a href="#projects"                 
              className="px-8 py-4 rounded-xl bg-linear-to-r from-primary to-indigo-500 text-white font-semibold shadow-lg flex items-center gap-3"
                animate={{ backgroundPosition: ["0%", "100%", "0%"] }}
                transition={{ duration: 8, repeat: Infinity }}
                style={{ backgroundSize: "200% 100%" }}
              >
               <Code className="h-4 w-4" /> View case Studies
              </motion.a>
              <a
                href="#contact"
                className="px-8 py-4 rounded-xl border border-primary/50 text-white font-semibold bg-background/60 backdrop-blur-sm flex items-center gap-3"
              >
                <Mail className="h-4 w-4" /> Technical Interview
              </a>

              <button
                onClick={handleViewResume}
                className="px-6 py-4 rounded-xl border border-bordern text-white font-semibold bg-background/60 backdrop-blur-sm flex items-center gap-2"
              >
                <Download className="h-4 w-4 " /> View Resume
              </button>
            </div>

            <div className="mt-6 text-sm text-white">
              🚀 <span className="text-indigo-400 font-semibold">Available Immediately</span> for Frontend & Full-Stack Developer Roles
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="flex-1 flex justify-center lg:justify-end w-full ">
            <img
              src={sanchay}
              alt="Sanchay Kumar Singh"
              className="sm:w-100 w-70 h-75 -mt-7 sm:mt-0 sm:h-130 max-w-md rounded-2xl shadow-2xl border border-border object-cover"
            />
          </div>
        </div>
      </div>

      {/* SCROLL INDICATOR */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center ">
        <div className="text-xs text-indigo-400 mb-5 flex items-center gap-2 px-4 py-2 rounded-full bg-background/80 backdrop-blur-sm border border-border shadow-lg">
          <MousePointerClick className="h-3 w-3" />
          <span>Explore Technical Portfolio</span>
        </div>

        <div className="w-5 h-8 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-2 bg-white rounded-full mt-2" />
        </div>
      </div>
    </section>
  );
};
export default HeroSection;