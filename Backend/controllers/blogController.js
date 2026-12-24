import Blog from "../models/blog.js";
import mongoose from "mongoose";
import Comment from "../models/comment.js";

export const postBlog = async(req,res) => {
    try {
        const {authorId , title , description , content ,category , imageUrl} = req.body;

        if(!authorId || !title || !description || !content || !category || !imageUrl){
            return res.status(400).json({
                status:false,
                message : "You should provide all the required details"
            })
        }

        await Blog.create({
            author : authorId,
            title,
            content,
            description,
            category,
            imageUrl
        })

        return res.status(200).json({
            status : true,
            message : "Your blog is created , please go and publish",
            Data : {
                Title : title,
                content : content
            }
        })

    } catch (error) {
       return res.status(500).json({
        status : false,
        message : error.message
       }) 
    }
}
export const getAllBlogs = async(req,res) => {
    try {
        const getAllPublishedBlogs = await Blog.find({ isPublished:true });

        return res.status(200).json({
            status : true,
            message : "Successfully fetched all blogs",
            data : getAllPublishedBlogs
        })

    } catch (error) {
       return res.status(500).json({
        status : false,
        message : error.message
       }) 
    }
}


export const getABlog = async (req, res) => {
    try {
        const { blogId } = req.params;

        if (!mongoose.Types.ObjectId.isValid(blogId)) {
            return res.status(400).json({
                status: false,
                message: "Invalid blog id"
            });
        }

        const blogDetails = await Blog.findById(blogId);

        if (!blogDetails) {
            return res.status(404).json({
                status: false,
                message: "Blog not found"
            });
        }

        return res.status(200).json({
            status: true,
            message: "Successfully fetched a blog",
            data: blogDetails
        });

    } catch (error) {
        return res.status(500).json({
            status: false,
            message: error.message
        });
    }
};

export const deleteBlog = async (req, res) => {
    try {

        const {id} = req.params;

        const blog = await Blog.findById(id);
         
        if(!blog){
            return res.status(400).json({
                Success : false,
                Message : "Bolg does not exist"
            })
        }

        await Comment.deleteMany({blog : id})

        await Blog.findByIdAndDelete(id)

        return res.status(200).json({
            Success : true,
            Message : "Blog Deleted Successfully"
        })
        
    } catch (error) {
        return res.status(500).json({
            status: false,
            message: error.message
        });
    }
};