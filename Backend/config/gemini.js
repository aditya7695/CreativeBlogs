
import { GoogleGenAI } from "@google/genai";

const geminiConfig =  () => {
    try {
      return new GoogleGenAI({apiKey : process.env.GEMINIAPIKEY});
    } catch (error) {
        console.log("Gemini Configration failed",error.message);
        process.exit(1);
    }
}

export default geminiConfig;