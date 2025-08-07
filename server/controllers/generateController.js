import { ChatOpenAI } from "@langchain/openai";
import { PromptTemplate } from "@langchain/core/prompts";
import dotenv from "dotenv";

dotenv.config();

const llm = new ChatOpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  temperature: 0.7,
});

const prompt = PromptTemplate.fromTemplate(
  "Write a professional LinkedIn post about the following topic:\n\n{topic}"
);

export const generateContent = async (req, res) => {
  const { topic } = req.body;

  try {
    const promptInput = await prompt.format({ topic });
    const response = await llm.invoke(promptInput);

    res.json({ content: response.content });
  } catch (error) {
    console.error("LangChain error:", error.message);
    res.status(500).json({ error: "Failed to generate content using LangChain" });
  }
};
