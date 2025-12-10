import {
  Github,
  Linkedin,
  Mail,
} from "lucide-react";
import React, { useState } from "react";
import toast from "react-hot-toast";

 const Footer = () => {
  const currentYear = new Date().getFullYear();

  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: "17067777-eb0c-4d4b-8039-e3b51331296e",
          subject: "New Newsletter Subscription 📩",
          email,
          message: `New subscriber: ${email}`,
        }),
      });

      const result = await response.json();
      if (result.success) {
        toast.success("Thank you for subscribing!");
        setEmail("");
      } else {
        toast.error("Subscription failed. Try again.");
      }
    } catch (error) {
      toast.error("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  const socialLinks = [
    { icon: <Github className="h-5 w-5" />, href: "https://github.com/Sanchay-Kumar-Singh" },
    { icon: <Linkedin className="h-5 w-5" />, href: "https://www.linkedin.com/in/sanchay-kumar-singh-a48155297/" },
    { icon: <Mail className="h-5 w-5" />, href: "mailto:sanchaysingh62425@gmail.com" }
  ];

  return (
    <footer
      className="
        w-full max-w-7xl mx-auto mb-12
        px-6 md:px-12 lg:px-20 pt-12
        rounded-3xl backdrop-blur-xl
        border border-gray-300/40 dark:border-gray-700/40
        bg-white/50 dark:bg-black/40
        shadow-lg
      "
    >

      {/* ---------- TOP SECTION ---------- */}
      <div className="flex flex-col md:flex-row justify-between w-full gap-10 border-b border-gray-400/40 dark:border-gray-700/40 pb-10">

        {/* Logo + Description */}
        <div className="md:max-w-96 text-2xl font-bold text-black dark:text-white">
          Sanchay Kumar Singh

          <p className="mt-6 text-sm leading-relaxed text-black/80 dark:text-white/80">
            “Building digital experiences through creativity, logic, and clean code.”
          </p>

          {/* Social Icons */}
          <div className="flex gap-4 mt-6">
            {socialLinks.map((s, i) => (
              <a
                key={i}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  p-2 rounded-full
                  border border-black/30 dark:border-white/30
                  hover:bg-black hover:text-white
                  dark:hover:bg-white dark:hover:text-black
                  transition
                "
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div>
          <h2 className="font-semibold mb-5 text-black dark:text-white">
            Portfolio
          </h2>

          <ul className="text-sm space-y-2 text-black dark:text-white">
            <li><a href="#hero" className="hover:text-indigo-500">Home</a></li>
            <li><a href="#about" className="hover:text-indigo-500">About</a></li>
            <li><a href="#projects" className="hover:text-indigo-500">Projects</a></li>
            <li><a href="#contact" className="hover:text-indigo-500">Contact</a></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div className="max-w-sm">
          <h2 className="font-semibold mb-5 text-black dark:text-white">
            Subscribe to our newsletter
          </h2>

          <p className="text-sm text-black/80 dark:text-white/80">
            The latest articles, resources, and news — sent weekly.
          </p>

          <form onSubmit={handleSubmit} className="mt-4">
            <div className="flex items-center gap-2">

              <input
                type="email"
                required
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="
                  w-full px-3 py-2 rounded-md text-sm outline-none
                  border border-black/40 dark:border-white/40
                  bg-white dark:bg-black
                  text-black dark:text-white
                  focus:ring-2 focus:ring-indigo-500
                "
              />

              <button
                type="submit"
                disabled={loading}
                className="
                  px-4 py-2 rounded-md text-white
                  bg-indigo-600 hover:bg-indigo-800
                  dark:bg-indigo-500 dark:hover:bg-indigo-700
                  transition
                "
              >
                {loading ? "..." : "Join"}
              </button>
            </div>
          </form>

        </div>
      </div>

      {/* ---------- BOTTOM SECTION ---------- */}
      <div className="flex flex-col sm:flex-row justify-center items-center gap-3 py-6 text-black dark:text-white text-sm">
        <p>© {currentYear} Sanchay Kumar Singh • All Rights Reserved.</p>

        <a
          href="#top"
          className="
            mt-2 sm:mt-0
            p-2 rounded-full text-white
            bg-indigo-500 hover:bg-indigo-700
            dark:bg-indigo-400 dark:hover:bg-indigo-600
            transition
          "
        >
          ↑
        </a>
      </div>

    </footer>
  );
};
export default Footer;