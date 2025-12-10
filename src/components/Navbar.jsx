import { useEffect, useState, useRef } from "react";
import {
  Home,
  User,
  Code,
  Briefcase,
  Mail,
  Sun,
  Moon,
  Volume2,
  VolumeX,
  Github,
  Linkedin,
  Award,
} from "lucide-react";

const navItems = [
  { name: "Home", href: "#hero", icon: Home },
  { name: "About", href: "#about", icon: User },
  { name: "Skills", href: "#skills", icon: Code },
  { name: "Projects", href: "#projects", icon: Briefcase },
  { name: "Certicates", href: "#certificates", icon: Award},
  { name: "Contact", href: "#contact", icon: Mail },
];

const ThemeToggle = () => {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const stored = localStorage.getItem("theme");
    if (stored === "dark") {
      document.documentElement.classList.add("dark");
      setTheme("dark");
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    document.documentElement.classList.toggle("dark");
    localStorage.setItem("theme", newTheme);
    setTheme(newTheme);
  };

  return (
    <button
      onClick={toggleTheme}
      className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-800"
    >
      {theme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
    </button>
  );
};

const Navbar = () => {
  const [activeSection, setActiveSection] = useState("#hero");
  const [showNavbar, setShowNavbar] = useState(true);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [isAudioReady, setIsAudioReady] = useState(false);
  const lastScrollYRef = useRef(0);
  const audioRef = useRef(null);

  const musicUrl = "/music.mp3";

  useEffect(() => {
    audioRef.current = new Audio(musicUrl);
    audioRef.current.loop = true;
    audioRef.current.volume = 0.5;
    audioRef.current.preload = "auto";

    const handleCanPlay = () => setIsAudioReady(true);
    audioRef.current.addEventListener("canplaythrough", handleCanPlay);

    return () => {
      audioRef.current?.pause();
      audioRef.current?.removeEventListener("canplaythrough", handleCanPlay);
      audioRef.current = null;
    };
  }, []);

  const toggleMusic = () => {
    if (!audioRef.current || !isAudioReady) return;

    if (isMusicPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(console.error);
    }

    setIsMusicPlaying(!isMusicPlaying);
  };

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setShowNavbar(!(currentScrollY > lastScrollYRef.current && currentScrollY > 100));
      lastScrollYRef.current = currentScrollY;

      const sections = navItems.map((item) => item.href);
      const scrollPosition = currentScrollY + 100;

      for (const section of sections) {
        const element = document.querySelector(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Top Right Buttons */}
      <div className="fixed top-4 right-4 z-50 flex gap-2">
        {/* GitHub */}
        <a
          href="https://github.com/Sanchay-Kumar-Singh"
          target="_blank"
          rel="noopener noreferrer"
          className="p-2 rounded-full bg-white/80 dark:bg-black/80 backdrop-blur-md text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700/50 border border-gray-200 dark:border-gray-700 shadow-sm"
        >
          <Github className="w-5 h-5" />
        </a>

        {/* LinkedIn */}
        <a
          href="https://www.linkedin.com/in/sanchay-kumar-singh-a48155297/"
          target="_blank"
          rel="noopener noreferrer"
          className="p-2 rounded-full bg-white/80 dark:bg-black/80 backdrop-blur-md text-blue-600 hover:bg-blue-100 dark:hover:bg-blue-900/50 border border-gray-200 dark:border-gray-700 shadow-sm"
        >
          <Linkedin className="w-5 h-5" />
        </a>

        {/* LeetCode */}
        <a
          href="https://leetcode.com/u/Sanchay_Kumar_Singh/"
          target="_blank"
          rel="noopener noreferrer"
          className="p-2 rounded-full bg-white/80 dark:bg-black/80 backdrop-blur-md text-yellow-600 hover:bg-yellow-100 dark:hover:bg-yellow-900/50 border border-gray-200 dark:border-gray-700 shadow-sm"
        >
          <Code className="w-5 h-5" />
        </a>

        {/* Music Button */}
        <button
          onClick={toggleMusic}
          disabled={!isAudioReady}
          className={`p-2 rounded-full bg-white/80 dark:bg-black/80  backdrop-blur-md border border-gray-200 dark:border-gray-700 shadow-sm ${
            !isAudioReady ? "opacity-50 cursor-not-allowed" : "text-purple-600 hover:bg-purple-600/10 dark:hover:bg-primary/20"
          }`}
        >
          {isMusicPlaying ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
        </button>
      </div>

      {/* Bottom Navbar */}
      <div
        className={`fixed bottom-4 left-1/2 transform -translate-x-1/2 z-50 transition-transform duration-300 ${
          showNavbar ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <div className="flex items-center bg-white/80 dark:bg-black/80 backdrop-blur-md rounded-full shadow-lg p-2 border border-gray-200 dark:border-gray-700">
          <div className="flex space-x-1 items-center">
            {navItems.map((item) => {
              const isActive = activeSection === item.href;
              return (
                <a
                  key={item.name}
                  href={item.href}
                  className={`p-2 rounded-full transition-colors flex flex-col items-center ${
                    isActive
                      ? "bg-primary text-white"
                      : "text-gray-600 dark:text-gray-300 hover:text-primary"
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  <span className="text-xs mt-1 hidden md:block">{item.name}</span>
                </a>
              );
            })}
            <div className="flex items-center px-2">
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
export default Navbar;
