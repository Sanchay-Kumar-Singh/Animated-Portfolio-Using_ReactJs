import React, { useState, useEffect } from 'react';
import { Briefcase, Code, User, Download, Calendar, Sparkles, Target, Github, Linkedin, Twitter, Mail, Star } from 'lucide-react';
import sanchay from "../assets/sanchay.png";

const AboutSection = () => {

  const [activeTab, setActiveTab] = useState('personal');
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [counter, setCounter] = useState(0);

  const techStack = [
    { category: "Frontend", items: ["HTML5", "CSS3", "JavaScript", "Tailwind CSS", "React.js"] },
    { category: "Backend", items: ["Node.js", "Express", "RESTful API", "MongoDB", "MySql"] },
    { category: "Tools", items: ["Visual Studio", "Git & GitHub", "Postman", "Vercel", "Canva"] },
    { category: "Programming", items: ["Java ", "Python", "DSA"] }
  ];

  const features = [
    "Full-stack expertise",
    "Clean, maintainable code",
    "Performance optimization",
    "Agile methodology",
    "Problem-solving",
    "Scalable architecture design",
    "Timely delivery"
  ];

  const socialLinks = [
    { icon: <Github className="h-5 w-5" />, href: "https://github.com/Sanchay-Kumar-Singh" },
    { icon: <Linkedin className="h-5 w-5" />, href: "https://www.linkedin.com/in/sanchay-kumar-singh-a48155297/" },
    { icon: <Mail className="h-5 w-5" />, href: "mailto:sanchaysingh62425@gmail.com" }
  ];

  useEffect(() => {
    const handleMouseMove = (e) => setMousePosition({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => setCounter(prev => (prev + 1) % 4), 2000);
    return () => clearInterval(interval);
  }, []);

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = '/Sanchay_Kumar_Singh-Resume._.pdf';
    link.download = 'Sanchay-Kumar-Singh-Resume-2026.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="about" className="relative py-16 md:py-28 px-4 sm:px-6 lg:px-12 bg-linear-to-br from-background via-background to-primary/5 overflow-hidden md:-mt-5">

      {/* Background Shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-72 sm:w-96 h-72 sm:h-96 bg-primary/5 rounded-full blur-3xl transition-all duration-1000 ease-out"
          style={{ transform: `translate(${mousePosition.x * 0.02}px, ${mousePosition.y * 0.02}px)` }} />
        <div className="absolute w-60 sm:w-80 h-60 sm:h-80 bg-secondary/5 rounded-full blur-3xl transition-all duration-1500 ease-out"
          style={{ transform: `translate(${mousePosition.x * -0.03}px, ${mousePosition.y * -0.03}px)` }} />
        <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-size-[64px_64px]" />
        <div className="absolute top-16 right-8 sm:top-20 sm:right-20 animate-float">
          <div className="w-6 sm:w-8 h-6 sm:h-8 bg-primary/20 rounded-lg rotate-45" />
        </div>
        <div className="absolute bottom-32 left-8 sm:bottom-40 sm:left-20 animate-float animation-delay-2000">
          <div className="w-5 sm:w-6 h-5 sm:h-6 bg-secondary/20 rounded-full" />
        </div>
      </div>

      <div className="container mx-auto max-w-7xl relative">

        {/* Title */}
        <div className="text-center mb-16 md:mb-20 px-2 sm:px-6">

          <div className="inline-flex items-center gap-3 px-4 sm:px-6 py-2 sm:py-3 rounded-2xl border border-indigo-400/20 bg-transparent  mb-6 transition-all duration-500 hover:bg-primary/15 hover:scale-105 group cursor-pointer">
            <div className="relative">
              <Sparkles className="h-4 sm:h-5 w-4 sm:w-5 text-white animate-pulse" />
              <div className="absolute -top-1 -right-1 w-2 h-2 bg-indigo-600 rounded-full animate-ping" />
            </div>
            <span className="text-sm sm:text-base font-semibold text-indigo-400 tracking-wide">ABOUT ME</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-6xl font-bold mb-4 sm:mb-6">
            <span className="bg-linear-to-r from-white to-indigo-500 bg-clip-text text-transparent">Transforming</span>
            <span className="block text-indigo-500 animate-pulse">Ideas Into Reality</span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-white max-w-3xl mx-auto leading-relaxed">
            Building digital experiences that combine <span className="text-indigo-400 font-semibold">innovation</span>,
            <span className="text-indigo-400 font-semibold"> performance</span>, and
            <span className="text-indigo-400 font-semibold"> elegance</span>
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 md:gap-12">

          {/* LEFT */}
          <div className="xl:col-span-2 space-y-8">

            {/* About Card */}
            <div className="bg-card/50 border border-gray-200/30 rounded-3xl p-6 sm:p-8 backdrop-blur-xl shadow-2xl hover:shadow-3xl hover:border-indigo-500/40 hover:bg-card/60 relative overflow-hidden group">

              <div className="absolute inset-0 opacity-5">
                <div className="absolute top-0 right-0 w-24 sm:w-32 h-24 sm:h-32 bg-primary rounded-full -translate-y-16 translate-x-16" />
                <div className="absolute bottom-0 left-0 w-20 sm:w-24 h-20 sm:h-24 bg-secondary rounded-full -translate-x-16 translate-y-16" />
              </div>

              <div className="relative flex flex-col md:flex-row items-center gap-6 md:gap-8">

                {/* Image */}
                <div className="relative shrink-0">
                  <div className="w-45 h-55 sm:w-35 sm:h-52 rounded-2xl overflow-hidden border-4 border-primary/20 shadow-2xl group-hover:border-primary/40 transition-transform duration-500 ease-out group-hover:scale-105 md:group-hover:scale-110 relative">
                    <img src={sanchay} alt="Sanchay" className="w-full h-full object-cover" />
                    <div className="absolute -bottom-2 -right-2 w-6 h-6 sm:w-8 sm:h-8 bg-green-500 rounded-full border-4 border-background flex items-center justify-center">
                      <div className="w-2 h-2 bg-green-300 rounded-full animate-pulse" />
                    </div>
                  </div>
                </div>

                <div>
                  <h1 className='text-3xl text-indigo-400 text-center font-bold'>About Me</h1>
                  <p className='text-justify text-white'>
                    🚀 Hi, I’m Sanchay Kumar Singh, a tech enthusiast passionate about Java programming and Data Structures & Algorithms. 🖐️ I love building modern, responsive, and user-centric web applications that blend design with functionality. I have strong expertise in frontend development (HTML, CSS, JavaScript, Bootstrap 5, Tailwind CSS, React.js, MySQL) and backend development (Node.js, Express.js, MongoDB), enabling me to build complete full-stack applications. I’m also proficient with Git & GitHub for version control and seamless team collaboration. 🧠 With 225+ LeetCode problems solved, I consistently strengthen my problem-solving skills. 🧑‍🎓 I aspire to grow in software or frontend development, applying my skills, creativity, and analytical mindset to deliver impactful and high-quality solutions.
                  </p>
                </div>

              </div>
            </div>

            {/* Tech Stack */}
            <div className="bg-card/50 border border-gray-200/30  rounded-3xl p-6 sm:p-8 backdrop-blur-xl shadow-2xl hover:shadow-3xl hover:border-primary/40 hover:bg-card/60">

              <h3 className="text-lg sm:text-2xl font-bold mb-6 text-white flex items-center gap-2">
                <Code className="h-6 w-6 text-indigo-400" />Tech Stack Overview
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 ">

                {techStack.map((stack, index) => (
                  <div key={index} className="bg-background/50 border border-border rounded-2xl p-3 border-gray-200/30  hover:border-white/50 hover:scale-105 transition-all duration-300">

                    <div className="flex items-center gap-2 mb-4 ">
                      <div className="p-2 bg-primary/10 rounded-lg text-indigo-400"><Code className="h-4 w-4" /></div>
                      <h4 className="font-semibold  text-white text-lg">{stack.category}</h4>
                    </div>

                    <div className="space-y-2">
                      {stack.items.map((item, i) => (
                        <div key={i} className="flex items-center gap-2 text-white hover:text-foreground transition">
                          <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-pulse" />{item}
                        </div>
                      ))}
                    </div>

                  </div>
                ))}

              </div>
            </div>

          </div>

          {/* RIGHT */}
          <div className="space-y-8">

            {/* Work Together */}
            <div className="bg-card/50 border border-gray-200/30  rounded-3xl p-6 backdrop-blur-xl shadow-2xl hover:shadow-3xl hover:border-primary/40 hover:bg-card/60">

              <h3 className="text-xl font-bold mb-6 text-center text-white">Let's Work Together</h3>

              <div className="flex flex-col sm:flex-row gap-4">

                <a href="#contact" className="flex-1 p-4 bg-indigo-500 text-white rounded-xl text-center font-semibold hover:bg-indigo-600 hover:scale-105 transition">
                  <div className="flex items-center justify-center gap-3 ">
                    <User className="h-5 w-5" />Start a Project
                  </div>
                </a>

                <button onClick={handleDownload} className="flex-1 p-4 border border-gray-200/30  rounded-xl font-semibold  hover:scale-105 transition">
                  <div className="flex items-center justify-center gap-2 text-white">
                    <Download className="h-5 w-5" />Download Resume
                  </div>
                </button>

              </div>

              <div className="mt-6 p-4 bg-background/50 rounded-xl border border-gray-200/30 ">
                <h4 className="font-semibold mb-2 text-center text-white">Quick Connect</h4>

                <div className="flex justify-center gap-4">
                  {socialLinks.map((social, i) => (
                    <a key={i} href={social.href} className="p-2 bg-background rounded-lg text-white hover:text-primary hover:bg-primary/10 hover:scale-110 transition">
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>

            </div>

            {/* Why Choose Me */}
            <div className="bg-card/50 border border-gray-200/30  rounded-3xl p-6 backdrop-blur-xl shadow-2xl hover:shadow-3xl hover:border-primary/40 hover:bg-card/60">

              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <Star className="h-5 w-5 text-indigo-400" />Why Choose Me
              </h3>

              <div className="space-y-3">
                {features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-3 p-2 rounded-lg hover:bg-background/50 hover:scale-105 transition">
                    <div className="w-2 h-2 bg-indigo-400 rounded-full animate-pulse" />
                    <span className="text-white hover:text-foreground">{feature}</span>
                  </div>
                ))}
              </div>

            </div>

          </div>

        </div>

      </div>

      {/* Floating Animations */}
      <style>
        {`
          @keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
          .animate-float { animation: float 3s ease-in-out infinite; }
          .animation-delay-2000 { animation-delay: 2s; }
        `}
      </style>

    </section>
  );
};
export default AboutSection;