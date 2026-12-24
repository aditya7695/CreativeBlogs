import Comment from "../models/comment.js";
import User from "../models/user.js";
// import {ObjectId} from "mongoose"

export const postComment = async (req, res) => {
    try {
        const userId = req.user?._id || req.user?.id;
        const { content, blogId } = req.body;

        if (!userId || !content || !blogId) {
            return res.status(400).json({
                status: false,
                message: "You should provide all the required details"
            });
        }

        const existingUser = await User.findById(userId).select("_id");
        if (!existingUser) {
            return res.status(404).json({
                status: false,
                message: "Authenticated user not found"
            });
        }

        const comment = await Comment.create({
            user: existingUser._id,
            content,
            blog: blogId
        });

        return res.status(201).json({
            status: true,
            message: "Your Comment is created",
            Data: {
                _id: comment._id,
                content: comment.content
            }
        });
    } catch (error) {
        return res.status(500).json({
            status: false,
            message: error.message
        });
    }
};
export const getBlogComments = async(req,res) => {
    try {
    
        const { blogId } = req.params;

       const comments = await Comment.find({ blog: blogId, isApproved: true })
    .populate({ path: "user", select: "name", match: { _id: { $ne: null } } });

        return res.status(200).json({   
            status : true,
            message : "Successfully fethed all comments of the blog",
            Data : comments
        })

    } catch (error) {
       return res.status(500).json({
        status : false,
        message : error.message
       }) 
    }
}

export const reviewComment = async(req,res) => {
    try {
    
        const { commentId } = req.params;
        const {approve} = req.body;

        if(req.user.role !== 'admin'){
            return res.status(400).json({
                Success : false,
                Message : "You not authorized to do this"
            })
        }

        await Comment.updateOne(
            {
                _id : commentId
            },{
                $set : {isApproved : approve}
            }
        )

        return res.status(200).json({   
            status : true,
            message : "Successfully changed status of approval of the comment",
        })

    } catch (error) {
       return res.status(500).json({
        status : false,
        message : error.message
       }) 
    }
}