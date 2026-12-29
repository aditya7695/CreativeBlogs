import geminiConfig from "../config/gemini.js";

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const generateBlogContent = async (req, res) => {
  try {
    const { title, category, description } = req.body;

    if (!title) {
      return res.status(400).json({
        status: false,
        message: "Title is mandatory",
      });
    }

    let aiPrompt = process.env.AI_PROMPT || "";
    aiPrompt += ` My title is ${title}.`;
    if (description) aiPrompt += ` My description is ${description}.`;
    if (category) aiPrompt += ` Category of a blog is ${category}.`;

    const ai = geminiConfig();

    let response;
    const maxRetries = 2;

    for (let attempt = 0; attempt <= maxRetries; attempt++) {
      try {
        response = await ai.models.generateContent({
          model: "gemini-3.5-flash-lite",
          contents: aiPrompt,
          config: {
            responseMimeType: "application/json",
          },
        });
        break; // success
      } catch (err) {
        if (err.status === 503 && attempt < maxRetries) {
          await sleep(1500 * (attempt + 1)); // wait 1.5s, then 3s
          continue;
        }
        throw err;
      }
    }

    const finalResponseObj = JSON.parse(response.text);

    return res.status(200).json({
  status: true,
  message: "Content generated successfully",
  data: finalResponseObj,
});
  } catch (error) {
    console.error("FULL AI ERROR:", error);
    return res.status(error.status || 500).json({
      status: false,
      message: error.status === 503
        ? "AI model is busy right now. Please try again in a few seconds."
        : error.message,
    });
  }
};