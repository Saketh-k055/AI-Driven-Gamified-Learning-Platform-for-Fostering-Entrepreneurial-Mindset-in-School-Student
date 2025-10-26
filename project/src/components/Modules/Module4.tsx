import { useState, useRef } from "react";
import { motion } from "framer-motion";
// If using html2canvas, you must first install: npm install html2canvas
import html2canvas from "html2canvas";

// --- Type Definitions for Mock Components ---
interface VideoPlayerProps {
  title: string;
  description: string;
  thumbnailColor: string;
}
const VideoPlayer = ({ title, description, thumbnailColor }: VideoPlayerProps) => (
  <div className={`p-4 rounded-xl ${thumbnailColor} mb-6 border-l-4 border-pink-700`}>
    <h3 className="text-lg font-semibold">{title}</h3>
    <p className="text-sm">{description}</p>
  </div>
);

// User type stub (replace with your app's User type)
interface User {}

interface Module4Props {
  user: User;
  onComplete: () => void;
}

export function Module4({ user: _user, onComplete }: Module4Props) {
  const [problem, setProblem] = useState("");
  const [solution, setSolution] = useState("");
  const [impact, setImpact] = useState("");
  const [poster, setPoster] = useState("");
  const [complete, setComplete] = useState(false);
  const [error, setError] = useState("");
  const posterRef = useRef<HTMLDivElement>(null);

  const handleGeneratePoster = () => {
    setError("");
    if (!problem.trim() || !solution.trim() || !impact.trim()) {
      setPoster("");
      setComplete(false);
      setError("Please fill in all fields to generate your poster.");
      return;
    }
    setPoster(`
🚩 PROBLEM
${problem}

💡 SOLUTION
${solution}

🌟 IMPACT
${impact}
    `.trim());
    setComplete(true);
  };

  // Download poster as PNG
  const handleDownloadPoster = async () => {
    if (posterRef.current) {
      const canvas = await html2canvas(posterRef.current);
      const link = document.createElement("a");
      link.download = "your_idea_poster.png";
      link.href = canvas.toDataURL();
      link.click();
    }
  };

  return (
    <motion.div 
      className="p-6 bg-white rounded-2xl shadow-xl text-gray-700 max-w-lg mx-auto"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <h2 className="text-3xl font-extrabold mb-6 text-pink-600 border-b-2 border-pink-200 pb-2">
        Module 4: Communicate Your Idea 🎤
      </h2>
      <VideoPlayer
        title="How to Pitch (Poster Style)"
        description="Fill all fields, generate an advertising poster, then download or share it!"
        thumbnailColor="bg-pink-200"
      />

      {error && <div className="text-red-600 font-bold mb-2">{error}</div>}

      {!poster && (
        <div className="space-y-4">
          <input
            type="text"
            placeholder="Problem you solved..."
            value={problem}
            onChange={(e) => setProblem(e.target.value)}
            className="w-full p-3 border-2 border-pink-300 rounded-xl focus:ring-pink-500 focus:border-pink-500"
          />
          <input
            type="text"
            placeholder="Your solution..."
            value={solution}
            onChange={(e) => setSolution(e.target.value)}
            className="w-full p-3 border-2 border-pink-300 rounded-xl focus:ring-pink-500 focus:border-pink-500"
          />
          <textarea
            placeholder="Why does your idea matter? (Describe the impact)"
            value={impact}
            onChange={(e) => setImpact(e.target.value)}
            rows={3}
            className="w-full p-3 border-2 border-pink-300 rounded-xl focus:ring-pink-500 focus:border-pink-500 resize-none"
          />
          <button
            onClick={handleGeneratePoster}
            className={`w-full mt-6 px-6 py-3 rounded-xl font-bold shadow-lg ${
              problem && solution && impact
                ? "bg-pink-500 text-white hover:bg-pink-600"
                : "bg-gray-400 text-gray-700 cursor-not-allowed"
            }`}
            disabled={!problem || !solution || !impact}
          >
            Generate Poster
          </button>
        </div>
      )}

      {poster && (
        <motion.div 
          className="mt-8 p-8 rounded-2xl shadow-2xl min-h-[200px] flex flex-col justify-center items-center text-center
          bg-gradient-to-br from-pink-200 to-fuchsia-100 text-gray-800 border-2 border-pink-400 relative"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div ref={posterRef} className="w-full">
            <h3 className="text-2xl font-bold uppercase tracking-tight mb-3 text-pink-800">
              Campaign Poster
            </h3>
            <pre className="whitespace-pre-wrap font-mono text-lg leading-snug bg-white/70 rounded-xl p-4">
              {poster}
            </pre>
          </div>
          <div className="mt-4 flex justify-center gap-4">
            <button
              onClick={handleDownloadPoster}
              className="bg-pink-500 text-white px-4 py-2 rounded-lg shadow hover:bg-pink-600"
            >
              Download Poster (PNG)
            </button>
            <button
              onClick={() => {
                setPoster("");
                setComplete(false);
                setProblem("");
                setSolution("");
                setImpact("");
                onComplete(); // Only call when user dismisses poster
              }}
              className="bg-gray-400 text-gray-900 px-4 py-2 rounded-lg shadow hover:bg-gray-600"
            >
              Close
            </button>
          </div>
        </motion.div>
      )}

      {complete && !poster && (
        <p className="text-pink-600 font-bold mt-4 text-center p-2 bg-pink-100 rounded-lg">
          🎤 Confident Communicator badge earned!
        </p>
      )}
    </motion.div>
  );
}
