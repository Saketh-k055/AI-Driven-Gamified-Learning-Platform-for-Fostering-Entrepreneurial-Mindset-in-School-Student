// import { useState } from 'react';
// import { motion } from 'framer-motion';
// import { VideoPlayer } from '../Shared/VideoPlayer';
// import { Lightbulb, Mic, Image as ImageIcon, CheckCircle } from 'lucide-react';
// import { aiService } from '../../services/aiService';
// import { storageService } from '../../services/storageService';

// interface Module1Props {
//   studentId: string;
//   onComplete: () => void;
// }

// export function Module1({ studentId, onComplete }: Module1Props) {
//   const [step, setStep] = useState<'video' | 'examples' | 'quiz' | 'activity'>('video');
//   const [quizAnswer, setQuizAnswer] = useState('');
//   const [problemText, setProblemText] = useState('');
//   const [isProcessing, setIsProcessing] = useState(false);
//   const [correctedText, setCorrectedText] = useState('');
//   const [submitted, setSubmitted] = useState(false);

//   const examples = [
//     { name: 'Sara', problem: 'Water shortage in her village', solution: 'Started rainwater harvesting project' },
//     { name: 'Arjun', problem: 'Plastic waste in school', solution: 'Organized a recycling club' },
//     { name: 'Maya', problem: 'Students struggling with homework', solution: 'Created peer tutoring program' },
//   ];

//   const handleQuizSubmit = () => {
//     if (quizAnswer.toLowerCase().includes('problem') || quizAnswer.toLowerCase().includes('solve')) {
//       setStep('activity');
//     }
//   };

//   const handleProblemSubmit = async () => {
//     if (!problemText.trim()) return;

//     setIsProcessing(true);
//     try {
//       const corrected = await aiService.correctGrammar(problemText);
//       setCorrectedText(corrected);

//       await storageService.saveProblemSubmission({
//         studentId,
//         problemText,
//         aiCorrectedText: corrected,
//       });

//       setSubmitted(true);

//       setTimeout(() => {
//         onComplete();
//       }, 2000);
//     } catch (error) {
//       console.error('Error submitting problem:', error);
//     } finally {
//       setIsProcessing(false);
//     }
//   };

//   const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const file = e.target.files?.[0];
//     if (file) {
//       setProblemText(prev => prev + ' [Image uploaded: ' + file.name + ']');
//     }
//   };

//   return (
//     <div className="max-w-4xl mx-auto">
//       <motion.div
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         className="mb-8"
//       >
//         <div className="flex items-center gap-3 mb-4">
//           <div className="bg-gradient-to-br from-yellow-400 to-orange-500 p-3 rounded-xl">
//             <Lightbulb className="w-8 h-8 text-white" />
//           </div>
//           <div>
//             <h1 className="text-3xl font-bold text-gray-900">Module 1: Discover a Problem</h1>
//             <p className="text-gray-600">Entrepreneurs solve real problems!</p>
//           </div>
//         </div>
//       </motion.div>

//       {step === 'video' && (
//         <motion.div
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           className="space-y-6"
//         >
//           <VideoPlayer
//             title="What is a Problem?"
//             description="Learn how entrepreneurs identify problems in their community"
//             thumbnailColor="from-yellow-400 to-orange-500"
//           />

//           <motion.button
//             whileHover={{ scale: 1.02 }}
//             whileTap={{ scale: 0.98 }}
//             onClick={() => setStep('examples')}
//             className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-bold py-4 rounded-xl shadow-lg"
//           >
//             Continue to Examples
//           </motion.button>
//         </motion.div>
//       )}

//       {step === 'examples' && (
//         <motion.div
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           className="space-y-6"
//         >
//           <div className="bg-white rounded-xl shadow-lg p-6">
//             <h2 className="text-2xl font-bold text-gray-900 mb-4">Real Stories of Problem Solvers</h2>

//             <div className="space-y-4">
//               {examples.map((example, index) => (
//                 <motion.div
//                   key={index}
//                   initial={{ opacity: 0, x: -20 }}
//                   animate={{ opacity: 1, x: 0 }}
//                   transition={{ delay: index * 0.2 }}
//                   className="p-4 bg-gradient-to-r from-orange-50 to-yellow-50 rounded-lg border-l-4 border-orange-400"
//                 >
//                   <h3 className="font-bold text-gray-900 mb-2">{example.name}'s Story</h3>
//                   <p className="text-gray-700 mb-1"><strong>Problem:</strong> {example.problem}</p>
//                   <p className="text-gray-700"><strong>Solution:</strong> {example.solution}</p>
//                 </motion.div>
//               ))}
//             </div>
//           </div>

//           <motion.button
//             whileHover={{ scale: 1.02 }}
//             whileTap={{ scale: 0.98 }}
//             onClick={() => setStep('quiz')}
//             className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-bold py-4 rounded-xl shadow-lg"
//           >
//             Take the Mini Quiz
//           </motion.button>
//         </motion.div>
//       )}

//       {step === 'quiz' && (
//         <motion.div
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           className="space-y-6"
//         >
//           <div className="bg-white rounded-xl shadow-lg p-6">
//             <h2 className="text-2xl font-bold text-gray-900 mb-4">Quick Check</h2>

//             <div className="space-y-4">
//               <div>
//                 <p className="text-lg text-gray-800 mb-3">What do entrepreneurs look for first?</p>
//                 <input
//                   type="text"
//                   value={quizAnswer}
//                   onChange={(e) => setQuizAnswer(e.target.value)}
//                   placeholder="Type your answer..."
//                   className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-orange-400 focus:ring-2 focus:ring-orange-200 outline-none"
//                 />
//               </div>

//               <motion.button
//                 whileHover={{ scale: 1.02 }}
//                 whileTap={{ scale: 0.98 }}
//                 onClick={handleQuizSubmit}
//                 disabled={!quizAnswer.trim()}
//                 className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-bold py-3 rounded-xl shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
//               >
//                 Submit Answer
//               </motion.button>
//             </div>
//           </div>
//         </motion.div>
//       )}

//       {step === 'activity' && (
//         <motion.div
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           className="space-y-6"
//         >
//           <div className="bg-white rounded-xl shadow-lg p-6">
//             <h2 className="text-2xl font-bold text-gray-900 mb-4">Your Turn: Find a Problem!</h2>

//             <p className="text-gray-700 mb-6">
//               Think about your school, home, or community. What problem do you see that needs solving?
//             </p>

//             <div className="space-y-4">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Describe the problem you've identified
//                 </label>
//                 <textarea
//                   value={problemText}
//                   onChange={(e) => setProblemText(e.target.value)}
//                   placeholder="Example: Many students waste food in the cafeteria..."
//                   rows={5}
//                   className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-orange-400 focus:ring-2 focus:ring-orange-200 outline-none"
//                 />
//               </div>

//               <div className="flex gap-4">
//                 <label className="flex-1 cursor-pointer">
//                   <input
//                     type="file"
//                     accept="image/*"
//                     onChange={handleImageUpload}
//                     className="hidden"
//                   />
//                   <motion.div
//                     whileHover={{ scale: 1.05 }}
//                     whileTap={{ scale: 0.95 }}
//                     className="flex items-center justify-center gap-2 px-4 py-3 border-2 border-dashed border-gray-300 rounded-lg hover:border-orange-400 transition"
//                   >
//                     <ImageIcon className="w-5 h-5 text-gray-600" />
//                     <span className="text-sm font-medium text-gray-700">Add Image</span>
//                   </motion.div>
//                 </label>

//                 <motion.button
//                   whileHover={{ scale: 1.05 }}
//                   whileTap={{ scale: 0.95 }}
//                   className="flex-1 flex items-center justify-center gap-2 px-4 py-3 border-2 border-dashed border-gray-300 rounded-lg hover:border-orange-400 transition"
//                 >
//                   <Mic className="w-5 h-5 text-gray-600" />
//                   <span className="text-sm font-medium text-gray-700">Voice Input</span>
//                 </motion.button>
//               </div>

//               {correctedText && (
//                 <motion.div
//                   initial={{ opacity: 0, scale: 0.95 }}
//                   animate={{ opacity: 1, scale: 1 }}
//                   className="p-4 bg-green-50 border-2 border-green-300 rounded-lg"
//                 >
//                   <p className="text-sm font-medium text-green-800 mb-2">AI Grammar Check:</p>
//                   <p className="text-gray-800">{correctedText}</p>
//                 </motion.div>
//               )}

//               {submitted && (
//                 <motion.div
//                   initial={{ opacity: 0, scale: 0.8 }}
//                   animate={{ opacity: 1, scale: 1 }}
//                   className="flex items-center gap-3 p-4 bg-gradient-to-r from-green-400 to-emerald-500 text-white rounded-lg"
//                 >
//                   <CheckCircle className="w-6 h-6" />
//                   <div>
//                     <p className="font-bold">Great work!</p>
//                     <p className="text-sm">You've completed Module 1 and earned the Problem Finder badge!</p>
//                   </div>
//                 </motion.div>
//               )}

//               <motion.button
//                 whileHover={{ scale: 1.02 }}
//                 whileTap={{ scale: 0.98 }}
//                 onClick={handleProblemSubmit}
//                 disabled={!problemText.trim() || isProcessing || submitted}
//                 className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-bold py-4 rounded-xl shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
//               >
//                 {isProcessing ? 'Processing...' : submitted ? 'Submitted!' : 'Submit Problem'}
//               </motion.button>
//             </div>
//           </div>
//         </motion.div>
//       )}
//     </div>
//   );
// }




import { useState } from 'react';
import { motion } from 'framer-motion';
import { VideoPlayer } from '../Shared/VideoPlayer';
import { Lightbulb, Mic, Image as ImageIcon, CheckCircle, AlertTriangle } from 'lucide-react'; // Added AlertTriangle
import { aiService } from '../../services/aiService';
import { storageService } from '../../services/storageService';

interface Module1Props {
    studentId: string;
    onComplete: () => void;
}

export function Module1({ studentId, onComplete }: Module1Props) {
    const [step, setStep] = useState<'video' | 'examples' | 'quiz' | 'activity'>('video');
    const [quizAnswer, setQuizAnswer] = useState('');
    const [problemText, setProblemText] = useState('');
    const [isProcessing, setIsProcessing] = useState(false);
    const [correctedText, setCorrectedText] = useState('');
    const [submitted, setSubmitted] = useState(false);
    
    // NEW STATE for Problem Validation
    const [validationResult, setValidationResult] = useState<{ isGood: boolean; feedback: string } | null>(null);
    const [validationAttempts, setValidationAttempts] = useState(0);

    const examples = [
        { name: 'Sara', problem: 'Water shortage in her village', solution: 'Started rainwater harvesting project' },
        { name: 'Arjun', problem: 'Plastic waste in school', solution: 'Organized a recycling club' },
        { name: 'Maya', problem: 'Students struggling with homework', solution: 'Created peer tutoring program' },
    ];

    const handleQuizSubmit = () => {
        // Simple keyword check for understanding
        if (quizAnswer.toLowerCase().includes('problem') || quizAnswer.toLowerCase().includes('solve')) {
            setStep('activity');
        }
    };

    const handleProblemSubmit = async () => {
        if (!problemText.trim() || submitted) return;

        setIsProcessing(true);
        setValidationAttempts(prev => prev + 1);
        setValidationResult(null); // Clear previous results

        try {
            // 1. AI Integration: Validate the problem's quality
            const validation = await aiService.validateProblem(problemText);
            setValidationResult(validation);

            // 2. Check Validation Result
            if (!validation.isGood && validationAttempts < 2) {
                // Not good, but allow for refinement.
                setIsProcessing(false);
                return; 
            }
            
            // 3. AI Integration: Correct Grammar (If validation passed or it's the last attempt)
            const corrected = await aiService.correctGrammar(problemText);
            setCorrectedText(corrected);

            // 4. Save Submission
            await storageService.saveProblemSubmission({
                studentId,
                problemText,
                aiCorrectedText: corrected,
            });

            // 5. Complete Module
            setSubmitted(true);
            setTimeout(() => {
                onComplete();
            }, 2000);

        } catch (error) {
            console.error('Error submitting problem:', error);
            // On failure, still allow completion after a safety delay
            if (validationAttempts >= 2) {
                setSubmitted(true);
                setTimeout(() => onComplete(), 2000);
            }
        } finally {
            setIsProcessing(false);
        }
    };

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setProblemText(prev => prev + ' [Image uploaded: ' + file.name + ']');
        }
    };

    const canSubmit = problemText.trim().length > 0 && !submitted && !isProcessing;
    const isFinalAttempt = validationAttempts >= 2;

    return (
        <div className="max-w-4xl mx-auto">
            {/* ... (Header remains the same) ... */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8"
            >
                <div className="flex items-center gap-3 mb-4">
                    <div className="bg-gradient-to-br from-yellow-400 to-orange-500 p-3 rounded-xl">
                        <Lightbulb className="w-8 h-8 text-white" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">Module 1: Discover a Problem</h1>
                        <p className="text-gray-600">Entrepreneurs solve real problems!</p>
                    </div>
                </div>
            </motion.div>

            {/* ... (Video and Examples steps remain the same) ... */}

            {step === 'video' && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="space-y-6"
                >
                    <VideoPlayer
                        title="What is a Problem?"
                        description="Learn how entrepreneurs identify problems in their community"
                        thumbnailColor="from-yellow-400 to-orange-500"
                    />

                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setStep('examples')}
                        className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-bold py-4 rounded-xl shadow-lg"
                    >
                        Continue to Examples
                    </motion.button>
                </motion.div>
            )}

            {step === 'examples' && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="space-y-6"
                >
                    <div className="bg-white rounded-xl shadow-lg p-6">
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">Real Stories of Problem Solvers</h2>

                        <div className="space-y-4">
                            {examples.map((example, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.2 }}
                                    className="p-4 bg-gradient-to-r from-orange-50 to-yellow-50 rounded-lg border-l-4 border-orange-400"
                                >
                                    <h3 className="font-bold text-gray-900 mb-2">{example.name}'s Story</h3>
                                    <p className="text-gray-700 mb-1"><strong>Problem:</strong> {example.problem}</p>
                                    <p className="text-gray-700"><strong>Solution:</strong> {example.solution}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setStep('quiz')}
                        className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-bold py-4 rounded-xl shadow-lg"
                    >
                        Take the Mini Quiz
                    </motion.button>
                </motion.div>
            )}

            {step === 'quiz' && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="space-y-6"
                >
                    <div className="bg-white rounded-xl shadow-lg p-6">
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">Quick Check</h2>

                        <div className="space-y-4">
                            <div>
                                <p className="text-lg text-gray-800 mb-3">What do entrepreneurs look for first?</p>
                                <input
                                    type="text"
                                    value={quizAnswer}
                                    onChange={(e) => setQuizAnswer(e.target.value)}
                                    placeholder="Type your answer..."
                                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-orange-400 focus:ring-2 focus:ring-orange-200 outline-none"
                                />
                            </div>

                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={handleQuizSubmit}
                                disabled={!quizAnswer.trim()}
                                className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-bold py-3 rounded-xl shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                Submit Answer
                            </motion.button>
                        </div>
                    </div>
                </motion.div>
            )}
            
            {/* --- Activity Step: Problem Submission and Validation --- */}
            {step === 'activity' && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="space-y-6"
                >
                    <div className="bg-white rounded-xl shadow-lg p-6">
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">Your Turn: Find a Problem!</h2>

                        <p className="text-gray-700 mb-6">
                            Think about your school, home, or community. What problem do you see that needs solving?
                        </p>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Describe the problem you've identified
                                </label>
                                <textarea
                                    value={problemText}
                                    onChange={(e) => {
                                        setProblemText(e.target.value);
                                        setValidationResult(null); // Clear validation on change
                                    }}
                                    placeholder="Example: Many students waste food in the cafeteria..."
                                    rows={5}
                                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-orange-400 focus:ring-2 focus:ring-orange-200 outline-none"
                                />
                            </div>

                            <div className="flex gap-4">
                                {/* Image and Voice inputs */}
                                <label className="flex-1 cursor-pointer">
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={handleImageUpload}
                                        className="hidden"
                                    />
                                    <motion.div
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        className="flex items-center justify-center gap-2 px-4 py-3 border-2 border-dashed border-gray-300 rounded-lg hover:border-orange-400 transition"
                                    >
                                        <ImageIcon className="w-5 h-5 text-gray-600" />
                                        <span className="text-sm font-medium text-gray-700">Add Image</span>
                                    </motion.div>
                                </label>

                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="flex-1 flex items-center justify-center gap-2 px-4 py-3 border-2 border-dashed border-gray-300 rounded-lg hover:border-orange-400 transition"
                                >
                                    <Mic className="w-5 h-5 text-gray-600" />
                                    <span className="text-sm font-medium text-gray-700">Voice Input</span>
                                </motion.button>
                            </div>

                            {/* --- AI Validation Feedback Display --- */}
                            {validationResult && (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className={`p-4 rounded-lg border-2 ${validationResult.isGood ? 'bg-green-50 border-green-300' : 'bg-red-50 border-red-300'}`}
                                >
                                    <div className="flex items-start gap-3">
                                        {validationResult.isGood ? (
                                            <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                                        ) : (
                                            <AlertTriangle className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" />
                                        )}
                                        <div>
                                            <p className={`text-sm font-bold ${validationResult.isGood ? 'text-green-800' : 'text-red-800'} mb-1`}>
                                                AI Review: {validationResult.isGood ? 'Problem Identified!' : 'Needs Refinement'}
                                            </p>
                                            <p className="text-gray-700 text-sm">{validationResult.feedback}</p>
                                            {!validationResult.isGood && isFinalAttempt && (
                                                <p className="text-red-600 text-xs mt-1 font-medium">
                                                    You've had 2 attempts. Moving forward with the current problem.
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                            
                            {correctedText && (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="p-4 bg-blue-50 border-2 border-blue-300 rounded-lg"
                                >
                                    <p className="text-sm font-medium text-blue-800 mb-2">AI Grammar Check (Saved):</p>
                                    <p className="text-gray-800">{correctedText}</p>
                                </motion.div>
                            )}

                            {submitted && (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="flex items-center gap-3 p-4 bg-gradient-to-r from-green-400 to-emerald-500 text-white rounded-lg"
                                >
                                    <CheckCircle className="w-6 h-6" />
                                    <div>
                                        <p className="font-bold">Great work!</p>
                                        <p className="text-sm">You've completed Module 1 and earned the Problem Finder badge!</p>
                                    </div>
                                </motion.div>
                            )}

                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={handleProblemSubmit}
                                disabled={!canSubmit || isProcessing}
                                className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-bold py-4 rounded-xl shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isProcessing 
                                    ? 'Analyzing...' 
                                    : submitted 
                                        ? 'Submitted!' 
                                        : (validationResult && !validationResult.isGood && !isFinalAttempt)
                                            ? `Refine & Re-Analyze (Attempt ${validationAttempts + 1}/3)`
                                            : 'Submit Problem'
                                }
                            </motion.button>
                            {validationResult && !validationResult.isGood && !isFinalAttempt && (
                                <p className="text-center text-sm text-gray-500">Refine your problem description based on the feedback above and try again. You have 1 more attempt.</p>
                            )}
                        </div>
                    </div>
                </motion.div>
            )}
        </div>
    );
}