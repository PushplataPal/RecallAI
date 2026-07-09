import Groq from "groq-sdk";

// Singleton client initialized lazily to avoid ESM import order issues with process.env
let groqInstance = null;

function getGroqClient() {
  if (!groqInstance) {
    if (!process.env.GROQ_API_KEY) {
      throw new Error("GROQ_API_KEY is not defined in the environment variables.");
    }
    groqInstance = new Groq({
      apiKey: process.env.GROQ_API_KEY,
    });
  }
  return groqInstance;
}

/**
 * Sends a query to the Groq LLM.
 * @param {string} question - The user's question.
 * @param {string} [context=""] - Optional context retrieved from engineering documents.
 * @returns {Promise<string>} - The LLM generated response.
 */
export async function getAIResponse(question, context = "") {
  try {
    const groq = getGroqClient();
    const messages = [];

    // System prompt setting the persona
    messages.push({
      role: "system",
      content: "You are RecallAI, an expert engineering assistant that preserves and retrieves organizational knowledge. Answer the questions professionally and clearly.",
    });

    if (context) {
      messages.push({
        role: "user",
        content: `Context info:\n${context}`,
      });
    }

    messages.push({
      role: "user",
      content: question,
    });

    const response = await groq.chat.completions.create({
      messages,
      model: "openai/gpt-oss-120b",
    });

    return response.choices[0]?.message?.content || "No response generated.";
  } catch (error) {
    console.error("Groq Service Error:", error);
    throw new Error(`Failed to generate AI response: ${error.message}`);
  }
}
