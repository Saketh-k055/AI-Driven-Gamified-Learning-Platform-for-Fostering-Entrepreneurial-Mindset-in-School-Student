// --- CONSTANTS ---
const TEXT_MODEL = 'gemini-2.5-flash-preview-09-2025';
// NOTE: API_KEY must be accessible globally or passed in a real-world scenario.
// In this environment, we rely on the global variable being set, but we declare it here:
const API_KEY = ""; 
const FETCH_TIMEOUT_MS = 5000; 

/**
 * Utility function to handle fetch with a timeout.
 */
const fetchWithTimeout = (url: string, options: RequestInit = {}, timeout = FETCH_TIMEOUT_MS) => {
    return Promise.race([
        fetch(url, options),
        new Promise<Response>((_, reject) =>
            setTimeout(() => reject(new Error('API request timed out')), timeout)
        )
    ]);
};

/**
 * Executes a call to the Gemini API to generate a concise, punchy poster pitch text.
 * @returns The AI-generated text pitch string (or an error message string starting with "Error:").
 */
export const generatePosterTextWithAI = async (
  problem: string,
  solution: string,
  impact: string
): Promise<string> => {
  if (!problem || !solution || !impact) {
    return "Error: Please fill in all fields (Problem, Solution, Impact) to generate an AI-powered poster.";
  }

  const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${TEXT_MODEL}:generateContent?key=${API_KEY}`;
  const systemInstruction = "You are a creative advertising copywriter. Your task is to turn the user's raw idea (Problem, Solution, Impact) into a single, highly concise, punchy, and compelling poster pitch. The final pitch must be under 30 words and use strong, attention-grabbing language.";
  const userQuery = `Original Idea Components: Problem: ${problem}. Solution: ${solution}. Impact: ${impact}. Generate the final, short poster pitch now.`;

  const payload = {
    contents: [{ parts: [{ text: userQuery }] }],
    systemInstruction: {
      parts: [{ text: systemInstruction }]
    },
  };

  const maxRetries = 2; 
  let attempt = 0;

  while (attempt < maxRetries) {
    let response;
    try {
      response = await fetchWithTimeout(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        let errorBody = await response.text();
        console.error(`Attempt ${attempt + 1}: API call failed. Status: ${response.status}. Body: ${errorBody.substring(0, 100)}...`);
        if (response.status === 429 && attempt < maxRetries - 1) {
          throw new Error("Rate limit exceeded. Retrying...");
        }
        throw new Error(`Error: Text API failed with status ${response.status}.`);
      }

      const result = await response.json();
      const text = result.candidates?.[0]?.content?.parts?.[0]?.text;

      if (text) {
        return text.trim();
      } else {
        return "Error: AI Text Generation returned empty content. Try rephrasing your inputs.";
      }

    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Unknown API error";
      console.error(`Attempt ${attempt + 1} failed (Text Generation):`, errorMessage);
      if (attempt === maxRetries - 1) {
        return `Error: Failed to generate AI pitch after multiple attempts. Reason: ${errorMessage.substring(0, 50)}...`;
      }
      const delay = Math.pow(2, attempt) * 1000;
      await new Promise(res => setTimeout(res, delay));
      attempt++;
    }
  }

  return "Error: Failed to generate AI pitch due to an unknown issue.";
};
