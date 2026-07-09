import express from "express";
import knowledgeBase from "../data/knowledgeBase.js";

const router = express.Router();

router.post("/ask", (req, res) => {

    const { question } = req.body;

    const lower = question.toLowerCase();

    const result = knowledgeBase.find(item =>
        lower.includes(item.keyword.toLowerCase())
    );

    if (result) {
        return res.json({
            success: true,
            answer: result.answer
        });
    }

    res.json({
        success: true,
        answer: "No relevant engineering memory found."
    });

});

export default router;