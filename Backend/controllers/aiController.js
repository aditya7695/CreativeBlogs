import geminiConfig from "../config/gemini.js";


export const generateBlogContent = async(req,res) => {
    try {

        const {title,
            category,
            description
        } = req.body

        if(!title){
          return res.status(500).json({
            Success : false,
            Message : "Title is mandatory"
        })  
        }

        let aiPrompt = process.env.AI_PROMPT;
        
        aiPrompt += `My title is ${title}`

        if(description){
            aiPrompt += `My description is ${description}`
        }

        if(category){
            aiPrompt += `Category of a blog is ${category}`
        }

        const ai = geminiConfig();

        const response = await ai.models.generateContent({
            model : 'gemini-3.5-flash-lite',
            contents : aiPrompt,
            config : {
                responseMimeType : "application/json"
            }
        })

        let responseStr = response.text;
        let finalResponseObj = JSON.parse(responseStr);

        return res.status(200).json({
            Success : true,
            Message : finalResponseObj
        })

        
    } catch (error) {
        return res.status(500).json({
            Success : false,
            Message : error.message
        })
    }
}