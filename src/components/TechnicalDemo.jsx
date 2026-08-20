import React from "react";
import { ArrowLeft, Play, Code2, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";

const TechnicalDemo = () => {
  const navigate = useNavigate();

  const videoId = "1MBbX5aGJg2iL5BMsB9l4mfQx-Gb";

  return (
    <div className="min-h-screen bg-[#050816] text-white px-4 py-10">
      <div className="max-w-6xl mx-auto">

        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 px-4 py-2 mb-8
                     rounded-lg border border-white/10
                     bg-white/5 hover:bg-indigo-500/20
                     transition-all"
        >
          <ArrowLeft size={18} />
          Back to Portfolio
        </button>

        {/* Header */}
        <div className="text-center mb-10">

          <div
            className="inline-flex items-center gap-2
                       px-5 py-2 rounded-full
                       border border-indigo-400/30
                       bg-indigo-400/10
                       text-indigo-400
                       text-sm font-medium mb-5"
          >
            <Sparkles size={16} />
            Technical Demonstration
          </div>

          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Fetching API
          </h1>

          <p className="max-w-2xl mx-auto text-white/70 text-lg">
            A practical demonstration of fetching API data using
            JavaScript, React.js, Fetch API and asynchronous operations.
          </p>
        </div>

        {/* Video */}
        <div
          className="relative w-full overflow-hidden
                     rounded-2xl border border-white/10
                     bg-black shadow-2xl"
        >
          <div className="absolute top-4 left-4 z-10
                          flex items-center gap-2
                          px-3 py-1.5 rounded-full
                          bg-black/70 backdrop-blur-sm
                          text-sm text-white">
            <Play size={14} className="fill-indigo-400 text-indigo-400" />
            Video Demonstration
          </div>

          <iframe
            src={`https://drive.google.com/file/d/${videoId}/preview`}
            className="w-full h-[300px] sm:h-[450px] md:h-[600px]"
            allow="autoplay"
            allowFullScreen
            title="Fetching API Technical Demonstration"
          />
        </div>

        {/* Technologies */}
        <div className="mt-10">

          <h2 className="text-2xl md:text-3xl font-bold mb-5">
            Technologies Used
          </h2>

          <div className="flex flex-wrap gap-3">
            {[
              "HTML5",
              "CSS3",
              "JavaScript (ES6+)",
              "React.js",
              "Fetch API",
              "REST API",
              "Async / Await",
            ].map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 rounded-lg
                           border border-indigo-400/20
                           bg-indigo-400/10
                           text-indigo-300 text-sm"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* What I Demonstrated */}
        <div
          className="mt-8 p-6 md:p-8 rounded-2xl
                     border border-white/10
                     bg-white/[0.03]"
        >
          <div className="flex items-center gap-3 mb-5">
            <Code2 className="text-indigo-400" size={24} />

            <h2 className="text-2xl font-bold">
              What I Demonstrated
            </h2>
          </div>

          <ul className="space-y-3 text-white/75">
            <li>• Making API requests using Fetch API</li>
            <li>• Handling asynchronous operations</li>
            <li>• Using async/await</li>
            <li>• Converting API response into JSON</li>
            <li>• Displaying dynamic API data in React.js</li>
            <li>• Handling API errors using try/catch</li>
          </ul>
        </div>

      </div>
    </div>
  );
};

export default TechnicalDemo;