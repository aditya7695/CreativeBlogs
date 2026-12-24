import geminiConfig from "../config/gemini.js";


export const generateContent = async(req,res) => {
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

        const response = ai.models.generateContent({
            model : 'gemini-flash-latest',
            contents : aiPrompt
        })

        console.log(response);

        return res.status(200).json({
            Success : true,
            Message : response
        })

        
    } catch (error) {
        return res.status(500).json({
            Success : false,
            Message : error.message
        })
    }
}