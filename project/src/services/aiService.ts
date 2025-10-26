import { GoogleGenAI, Type } from '@google/genai';

// 1. Initialize the AI Client and Model
// Make sure you have VITE_GEMINI_API_KEY set in your .env file
const ai = new GoogleGenAI({ 
    apiKey: import.meta.env.VITE_GEMINI_API_KEY 
});

// Using a fast, modern model
const MODEL = "gemini-2.5-flash"; 

export const aiService = {
    
    /**
     * 🚀 NEW FUNCTION: Validates the quality of a problem statement.
     * Checks for clarity, specificity, and real-world impact.
     */
    validateProblem: async (problem: string): Promise<{ isGood: boolean; feedback: string }> => {
        const prompt = `Review the following problem statement for clarity, specificity, and real-world impact. Determine if it is a 'good' problem (clear, specific, and impactful) or 'bad' (vague, too broad, or easily solvable). Respond with ONLY a JSON object containing two keys: 'isGood' (boolean) and 'feedback' (string). Problem: "${problem}"`;

        const schema = {
            type: Type.OBJECT,
            properties: {
                isGood: { type: Type.BOOLEAN, description: "True if the problem is clear, specific, and impactful, otherwise false." },
                feedback: { type: Type.STRING, description: "Concise feedback (max 2 sentences) suggesting how to improve the clarity or scope if it's a 'bad' problem, or confirming its strength if it's 'good'." },
            },
            required: ['isGood', 'feedback'],
        };

        try {
            const response = await ai.models.generateContent({
                model: MODEL,
                contents: prompt,
                config: {
                    responseMimeType: "application/json",
                    responseSchema: schema,
                }
            });

            const jsonText = response?.text?.trim() ?? '{}';
            return JSON.parse(jsonText);
        } catch (error) {
            console.error("Error validating problem:", error);
            // Fallback for API failure
            return { isGood: true, feedback: "We couldn't run the AI check, but your problem looks promising!" };
        }
    },

    /**
     * Corrects grammar, spelling, and punctuation of a given text.
     */
    correctGrammar: async (text: string): Promise<string> => {
        const prompt = `Correct the grammar, spelling, and punctuation of the following text. 
        Respond with ONLY the corrected text, ensuring proper capitalization and end punctuation. 
        Text to correct: "${text}"`;
        
        try {
            const response = await ai.models.generateContent({
                model: MODEL,
                contents: prompt,
            });
            
            return response?.text?.trim() ?? text;

        } catch (error) {
            console.error("Error correcting grammar:", error);
            return text; 
        }
    },

    /**
     * Generates creative idea prompts based on a problem description.
     */
    generateIdeaPrompts: async (problem: string): Promise<string[]> => {
        const prompt = `Based on the problem: "${problem}", generate a list of 3 diverse, creative, and thought-provoking idea prompts. 
        Present the result as a numbered list, with each prompt on a new line. Respond with ONLY the numbered list.`;

        try {
            const response = await ai.models.generateContent({
                model: MODEL,
                contents: prompt,
            });

            const text = response?.text?.trim() ?? '';
            
            const prompts = text
                .split('\n')
                .map(line => line.replace(/^\d+\.\s*/, '').trim())
                .filter(line => line.length > 0);

            return prompts.length > 0 ? prompts : [
                `What if you could use technology to solve "${problem}"?`,
                `How might a simple everyday solution help with "${problem}"?`,
            ];
        } catch (error) {
            console.error("Error generating prompts:", error);
            return [
                `What if you could use technology to solve "${problem}"?`,
                `How might a simple everyday solution help with "${problem}"?`,
            ];
        }
    },

    /**
     * Generates a validation quiz for a given idea, using Structured JSON Output.
     */
    generateValidationQuiz: async (idea: string): Promise<Array<{ question: string; answer: boolean }>> => {
        const prompt = `Generate a 3-question 'yes/no' validation quiz for the business idea: "${idea}". 
        The questions should focus on market viability, feasibility, and demand.`;
        
        const schema = {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    question: { type: Type.STRING, description: "The validation question." },
                    answer: { type: Type.BOOLEAN, description: "The ideal (optimistic) 'yes' or 'no' answer to the question." },
                },
                required: ['question', 'answer'],
            }
        };

        try {
            const response = await ai.models.generateContent({
                model: MODEL,
                contents: prompt,
                config: {
                    responseMimeType: "application/json",
                    responseSchema: schema,
                }
            });

            const jsonText = response?.text?.trim() ?? '[]';
            return JSON.parse(jsonText);
        } catch (error) {
            console.error("Error generating quiz:", error);
            return [
                { question: 'Is this solution easy to implement?', answer: true },
                { question: 'Will people actually use this solution?', answer: true },
                { question: 'Does this solve the core problem?', answer: true },
            ];
        }
    },

    /**
     * Calculates the score and provides feedback based on user quiz answers.
     */
    validateIdea: async (answers: Record<string, boolean>): Promise<{ score: number; feedback: string }> => {
        await new Promise(resolve => setTimeout(resolve, 300)); 

        const totalAnswers = Object.keys(answers).length;
        const yesCount = Object.values(answers).filter(a => a).length;
        const score = Math.round((yesCount / totalAnswers) * 100);

        let feedback = '';
        if (score >= 80) {
            feedback = 'Great! Your idea looks very promising. You are thinking like a real entrepreneur!';
        } else if (score >= 60) {
            feedback = 'Good start! Think about how you can improve your idea to make it even better.';
        } else {
            feedback = 'Keep thinking! Every entrepreneur faces challenges. Try to refine your idea and make it stronger.';
        }

        return { score, feedback };
    },

    /**
     * Generates compelling content for a poster based on a problem and idea.
     */
    generatePosterContent: async (problem: string, idea: string): Promise<{ problem: string; solution: string; impact: string }> => {
        const prompt = `Generate compelling content for a marketing poster for this idea. 
        Problem: "${problem}". Idea/Solution: "${idea}".
        Generate a summary of the problem, a concise statement of the solution, and a powerful statement on the impact.`;
        
        const schema = {
            type: Type.OBJECT,
            properties: {
                problem: { type: Type.STRING, description: "A catchy, short description of the problem." },
                solution: { type: Type.STRING, description: "A concise, actionable statement of the idea/solution." },
                impact: { type: Type.STRING, description: "A powerful, emotional statement of the positive impact." },
            },
            required: ['problem', 'solution', 'impact'],
        };

        try {
            const response = await ai.models.generateContent({
                model: MODEL,
                contents: prompt,
                config: {
                    responseMimeType: "application/json",
                    responseSchema: schema,
                }
            });

            const jsonText = response?.text?.trim() ?? '{}';
            return JSON.parse(jsonText);
        } catch (error) {
            console.error("Error generating poster content:", error);
            return {
                problem: problem,
                solution: idea,
                impact: `This solution can make a real difference by helping people overcome ${problem.toLowerCase()}.`,
            };
        }
    },
};