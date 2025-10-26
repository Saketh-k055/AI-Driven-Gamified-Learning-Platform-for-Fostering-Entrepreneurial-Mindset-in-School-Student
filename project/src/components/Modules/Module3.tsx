// import { useState } from "react";
// import { motion } from "framer-motion";
// import { VideoPlayer } from "../Shared/VideoPlayer";
// import { aiService } from "../../services/aiService";
// import { User } from "../../types";

// interface Module3Props {
//   user: User;
//   onComplete: () => void;
// }

// export function Module3({ onComplete }: Module3Props) {
//   // user unused, removed to solve warning
//   const [idea, setIdea] = useState("");
//   const [quiz, setQuiz] = useState<{ question: string; answer: boolean }[]>([]);
//   const [feedback, setFeedback] = useState("");
//   const [finished, setFinished] = useState(false);

//   const handleStartValidation = async () => {
//     const quizData = await aiService.generateValidationQuiz(idea);
//     setQuiz(quizData);
//   };

//   const handleFinish = async () => {
//     // Temporarily disabling feedback due to missing method
//     // const aiFeedback = await aiService.generateFeedback(idea);
//     // setFeedback(aiFeedback);

//     setFinished(true);
//     onComplete();
//   };

//   return (
//     <motion.div className="p-6 bg-white rounded-2xl shadow-md text-gray-700">
//       <h2 className="text-2xl font-bold mb-4 text-green-600">Module 3: Validate Your Idea ✅</h2>
//       <VideoPlayer
//         title="Is Your Idea Practical?"
//         description="A quick guide to checking feasibility and audience appeal."
//         thumbnailColor="bg-green-200"
//       />
//       <textarea
//         placeholder="Describe your idea in one line..."
//         value={idea}
//         onChange={(e) => setIdea(e.target.value)}
//         className="w-full mt-4 p-3 border-2 border-green-300 rounded-lg"
//       />
//       <button
//         onClick={handleStartValidation}
//         disabled={!idea}
//         className="bg-green-500 text-white px-5 py-2 mt-3 rounded-md hover:bg-green-600"
//       >
//         Start Validation Quiz
//       </button>
//       {quiz.length > 0 && (
//         <div className="mt-4 space-y-3">
//           {quiz.map((q, idx) => (
//             <div key={idx} className="p-3 border rounded-md">
//               <p className="font-semibold">{q.question}</p>
//             </div>
//           ))}
//           <button onClick={handleFinish} className="bg-green-600 text-white px-5 py-2 mt-3 rounded-md">
//             Finish & Get Feedback
//           </button>
//         </div>
//       )}
//       {feedback && <p className="text-green-700 mt-4 font-semibold">AI Feedback: {feedback}</p>}
//       {finished && <p className="text-green-500 font-bold mt-4">🏗 Solution Builder badge earned!</p>}
//     </motion.div>
//   );
// }
import { useState, useEffect } from "react";
// import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { VideoPlayer } from "../Shared/VideoPlayer";
import { aiService } from "../../services/aiService";
import { storageService } from "../../services/storageService";
import { User } from "../../types"; 

// Define the shape of a quiz item with user answer
interface QuizItem {
  question: string;
  answer: boolean; // The ideal/expected answer from AI
  userAnswer: boolean; // The student's answer
}

interface Module3Props {
  user: User;
  onComplete: () => void;
}

export function Module3({ user, onComplete }: Module3Props) {
  const [step, setStep] = useState<'video' | 'quiz' | 'feedback'>('video');
  const [idea, setIdea] = useState("");
  const [quiz, setQuiz] = useState<QuizItem[]>([]);
  const [validationResult, setValidationResult] = useState<{ score: number; feedback: string } | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  // 1. Fetch the latest submitted idea from Module 2 on component load
  useEffect(() => {
    // Assuming getIdeaSubmissions returns an array of IdeaSubmission
    const latestIdea = storageService.getIdeaSubmissions(user.id).pop(); 
    if (latestIdea) {
      setIdea(latestIdea.ideaText); 
    }
  }, [user.id]);

  // Handler for starting the quiz generation
  const handleStartValidation = async () => {
    if (!idea.trim()) return;

    setIsProcessing(true);
    try {
      const quizData = await aiService.generateValidationQuiz(idea);
      
      const initialQuiz: QuizItem[] = quizData.map(item => ({
        ...item,
        userAnswer: false, // Defaulting to 'No'
      }));

      setQuiz(initialQuiz);
      setStep('quiz');

    } catch (error) {
      console.error("Error generating validation quiz:", error);
    } finally {
      setIsProcessing(false);
    }
  };

  // Handler for recording user's quiz answers
  const handleAnswer = (index: number, answer: boolean) => {
    setQuiz(prevQuiz => 
        prevQuiz.map((item, idx) => 
            idx === index ? { ...item, userAnswer: answer } : item
        )
    );
  };
  
  // Handler for the final submission and validation
  const handleFinish = async () => {
    setIsProcessing(true);
    
    // Format answers for the AI service
    const answersForAI = quiz.reduce((acc, q) => {
        acc[q.question] = q.userAnswer;
        return acc;
    }, {} as Record<string, boolean>);

    try {
        // AI Integration: Get validation score and feedback
        const result = await aiService.validateIdea(answersForAI);
        setValidationResult(result);
        
        // 🛑 IMPORTANT: This object must now match the ValidationResponse type definition.
        // The fix relies on updating the types.ts file (see below).
        await storageService.saveValidationResponse({
            studentId: user.id,
            quizResponses: answersForAI, // This line was causing the error
            score: result.score,
            feedback: result.feedback,
        });

        setStep('feedback');
        
        // Complete the module after showing feedback for a moment
        setTimeout(() => {
          onComplete();
        }, 3000); 

    } catch (error) {
        console.error("Error validating idea:", error);
    } finally {
        setIsProcessing(false);
    }
  };


  return (
    <motion.div 
      className="max-w-4xl mx-auto p-6 bg-white rounded-2xl shadow-xl text-gray-700 space-y-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="flex items-center gap-3">
        <h2 className="text-3xl font-bold text-green-600">Module 3: Validate Your Idea ✅</h2>
      </div>

      {/* --- Step 1: Video and Idea Input --- */}
      {step === 'video' && (
        <>
          <VideoPlayer
            title="Is Your Idea Practical?"
            description="A quick guide to checking feasibility and audience appeal."
            thumbnailColor="bg-green-200"
          />
          <textarea
            placeholder="Describe your best idea from Module 2 here to validate it..."
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
            rows={3}
            className="w-full mt-4 p-3 border-2 border-green-300 rounded-lg focus:border-green-500 outline-none"
          />
          <button
            onClick={handleStartValidation}
            disabled={!idea.trim() || isProcessing}
            className="w-full bg-green-500 text-white font-bold px-5 py-3 rounded-xl hover:bg-green-600 disabled:opacity-50"
          >
            {isProcessing ? 'Generating Quiz...' : 'Generate Validation Quiz'}
          </button>
        </>
      )}

      {/* --- Step 2: Quiz --- */}
      {step === 'quiz' && quiz.length > 0 && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
          <h3 className="text-xl font-bold text-gray-800">Answer these questions about your idea:</h3>
          {quiz.map((q, idx) => (
            <div key={idx} className="p-4 border border-gray-200 rounded-lg bg-gray-50">
              <p className="font-semibold mb-2">{idx + 1}. {q.question}</p>
              <div className="flex space-x-4">
                <button
                  onClick={() => handleAnswer(idx, true)}
                  className={`px-4 py-2 rounded-full font-medium transition-colors ${q.userAnswer === true ? 'bg-green-500 text-white shadow-md' : 'bg-white text-gray-700 border border-gray-300 hover:bg-green-50'}`}
                >
                  Yes
                </button>
                <button
                  onClick={() => handleAnswer(idx, false)}
                  className={`px-4 py-2 rounded-full font-medium transition-colors ${q.userAnswer === false ? 'bg-red-500 text-white shadow-md' : 'bg-white text-gray-700 border border-gray-300 hover:bg-red-50'}`}
                >
                  No
                </button>
              </div>
            </div>
          ))}
          <button 
            onClick={handleFinish} 
            disabled={isProcessing}
            className="w-full bg-blue-500 text-white font-bold px-5 py-3 mt-3 rounded-xl hover:bg-blue-600 disabled:opacity-50"
          >
            {isProcessing ? 'Validating...' : 'Submit Answers & Get Feedback'}
          </button>
        </motion.div>
      )}

      {/* --- Step 3: Feedback --- */}
      {step === 'feedback' && validationResult && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-6 bg-yellow-50 border-4 border-yellow-400 rounded-xl space-y-4">
          <h3 className="text-2xl font-bold text-yellow-800">Validation Complete!</h3>
          <p className="text-4xl font-extrabold text-green-700">Score: {validationResult.score}%</p>
          <p className="text-lg text-gray-800">{validationResult.feedback}</p>
          <p className="text-green-500 font-bold mt-4">🏗 Solution Builder badge earned!</p>
        </motion.div>
      )}

    </motion.div>
  );
}