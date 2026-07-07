import "dotenv/config";
import { GoogleGenerativeAI } from "@google/generative-ai";

console.log("Key length:", process.env.GEMINI_API_KEY?.length);
console.log("Key starts with:", process.env.GEMINI_API_KEY?.slice(0, 6));

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function run() {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
    const result = await model.generateContent("Say hello in one sentence.");
    console.log("SUCCESS:", result.response.text());
  } catch (err) {
    console.error("FAILED:", err.message);
  }
}

