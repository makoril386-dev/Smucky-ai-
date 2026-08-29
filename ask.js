const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

module.exports = async function handler(req, res) {

    // CORS
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");

    // Browser preflight request
    if (req.method === "OPTIONS") {
        return res.status(200).end();
    }

    // Only POST is allowed
    if (req.method !== "POST") {
        return res.status(405).json({
            success: false,
            error: "Method not allowed. Use POST."
        });
    }

    try {

        const { message } = req.body || {};

        if (!message || typeof message !== "string") {
            return res.status(400).json({
                success: false,
                error: "Message is required."
            });
        }

        if (!process.env.GEMINI_API_KEY) {
            return res.status(500).json({
                success: false,
                error: "GEMINI_API_KEY is not configured."
            });
        }

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents:
                "You are SMUCKY DEE TECH AI, a helpful, friendly and intelligent AI assistant. " +
                "Give clear, useful and accurate answers.\n\n" +
                "User: " + message
        });

        const reply = response.text;

        return res.status(200).json({
            success: true,
            reply: reply
        });

    } catch (error) {

        console.error("Gemini error:", error);

        return res.status(500).json({
            success: false,
            error: "Gemini request failed.",
            details: error.message
        });
    }
};
