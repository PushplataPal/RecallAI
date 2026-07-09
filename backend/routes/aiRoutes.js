import express from "express";
import { getAIResponse } from "../services/groq.js";
import { recallMemories, retainStructuredMemory } from "../services/hindsight.js";

const router = express.Router();

router.post("/ask", async (req, res) => {
    try {
        const { question } = req.body;
        
        // 1. Retrieve context memories from Hindsight (gracefully fallback if offline)
        const { context, sources } = await recallMemories(question);

        // 2. Query Groq LLM passing the retrieved context
        const answer = await getAIResponse(question, context);

        // 3. Store the structured memory of the interaction back into Hindsight
        retainStructuredMemory(question, answer, sources).catch(err => {
            console.error("Async memory retention failed:", err);
        });

        res.json({
            success: true,
            answer
        });
    } catch (error) {
        console.error("Route Error:", error);
        res.status(500).json({
            success: false,
            error: "Internal Server Error"
        });
    }
});

export default router;