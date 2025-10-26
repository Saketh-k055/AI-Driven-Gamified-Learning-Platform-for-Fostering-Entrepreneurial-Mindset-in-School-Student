import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { VideoPlayer } from "../Shared/VideoPlayer";
import { aiService } from "../../services/aiService";
import { storageService } from "../../services/storageService";
import { User } from "../../types";
import { CheckCircle, Brain, Target } from "lucide-react";

interface Module2Props {
  user: User;
  onComplete: () => void;
}

export function Module2({ user, onComplete }: Module2Props) {
  // States for the workflow
  const [problemText, setProblemText] = useState(""); // The problem fetched from Module 1
  const [prompts, setPrompts] = useState<string[]>([]); // AI generated prompts
  const [ideaText, setIdeaText] = useState(""); // The student's final chosen idea
  const [isProcessing, setIsProcessing] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // 1. Fetch the student's most recently submitted problem on load
  useEffect(() => {
    const latestProblemSubmission = storageService.getProblemSubmissions(user.id).pop();
    if (latestProblemSubmission) {
      // Use the AI-corrected text if available, otherwise the original problem
      setProblemText(latestProblemSubmission.aiCorrectedText || latestProblemSubmission.problemText);
    } else {
      setProblemText("A crucial problem was not found. Please describe one here.");
    }
  }, [user.id]);

  // 2. AI Integration: Generate idea prompts based on the problem
  const handleGeneratePrompts = async () => {
    if (!problemText.trim()) return;

    setIsProcessing(true);
    setPrompts([]);

    try {
      const generatedPrompts = await aiService.generateIdeaPrompts(problemText);
      setPrompts(generatedPrompts);
    } catch (error) {
      console.error('Error generating idea prompts:', error);
      // Fallback/Mock prompts on failure
      setPrompts(["Try a technology-based solution.", "Think about a community outreach program."]);
    } finally {
      setIsProcessing(false);
    }
  };

  // 3. Save Idea Submission and Complete Module
  const handleIdeaSubmit = async () => {
    if (!ideaText.trim() || submitted) return;

    setIsProcessing(true);
    try {
      // ✅ CORRECT CALL to storageService.saveIdeaSubmission
      await storageService.saveIdeaSubmission({
        studentId: user.id,
        problemText: problemText, // This requires the update in types.ts
        ideaText: ideaText,
        promptsUsed: prompts.length > 0 ? prompts.join('; ') : 'User-defined',
      });

      setSubmitted(true);
      
      // Award badge and complete the module
      setTimeout(() => {
        onComplete();
      }, 2000);
    } catch (error) {
      console.error('Error submitting idea:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  const isIdeaReady = prompts.length > 0;

  return (
    <motion.div 
      className="max-w-4xl mx-auto p-6 bg-white rounded-2xl shadow-xl text-gray-700 space-y-6" 
      initial={{ opacity: 0, y: 30 }} 
      animate={{ opacity: 1, y: 0 }}
    >
      <h2 className="text-3xl font-bold mb-4 text-blue-600">Module 2: Generate an Idea 💡</h2>
      
      {/* Video & Problem Display */}
      <VideoPlayer
        title="Brainstorming for Entrepreneurs"
        description="Techniques to transform problems into innovative ideas."
        thumbnailColor="from-blue-400 to-cyan-500"
      />

      <div className="p-4 bg-blue-50 rounded-xl border border-blue-200">
        <p className="font-bold text-gray-800">Your Problem (from Module 1):</p>
        <p className="text-blue-700 italic font-medium">{problemText}</p>
        {prompts.length === 0 && (
          <button
            onClick={handleGeneratePrompts}
            disabled={!problemText || isProcessing}
            className="w-full bg-blue-500 text-white font-bold py-2 mt-3 rounded-lg hover:bg-blue-600 disabled:opacity-50"
          >
            {isProcessing ? "Generating Prompts..." : "Generate Idea Prompts with AI"}
          </button>
        )}
      </div>

      {/* AI Prompts and Final Idea Input */}
      {isIdeaReady && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
            <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2"><Brain className="w-5 h-5 text-cyan-500" /> AI Idea Prompts</h3>
            
            <ul className="list-disc ml-6 space-y-2 text-gray-700">
              {prompts.map((prompt, idx) => (
                <li key={idx} className="flex items-start">
                  <span className="text-cyan-600 font-bold mr-2 mt-0.5"><Target size={16} /></span>
                  {prompt}
                </li>
              ))}
            </ul>

            <h3 className="text-xl font-bold text-gray-900 mt-6 mb-3">Your Best Idea:</h3>
            <textarea
              placeholder="Write your final, best idea here (This will be saved for Module 3 validation)..."
              value={ideaText}
              onChange={(e) => setIdeaText(e.target.value)}
              rows={4}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-400 outline-none"
            />
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleIdeaSubmit}
            disabled={!ideaText.trim() || isProcessing || submitted}
            className="w-full bg-gradient-to-r from-blue-400 to-cyan-500 text-white font-bold py-4 rounded-xl shadow-lg disabled:opacity-50"
          >
            {isProcessing ? 'Submitting...' : submitted ? 'Submitted!' : 'Submit Final Idea'}
          </motion.button>
        </motion.div>
      )}

      {/* Submission Confirmation */}
      {submitted && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex items-center gap-4 p-6 bg-gradient-to-r from-green-400 to-emerald-500 text-white rounded-lg shadow-2xl mt-6"
        >
          <CheckCircle className="w-8 h-8 flex-shrink-0" />
          <div>
            <p className="font-bold text-xl">Module 2 Complete!</p>
            <p className="text-sm">You've earned the Creative Thinker badge and are ready for validation.</p>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}