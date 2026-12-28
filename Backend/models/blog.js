import mongoose from 'mongoose';


const blogSchema = new mongoose.Schema(
    {
        author: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true
        },
        title: {
            type: String,
            required: true,
            unique: [true, "This Blog Title already Exist"],
        },
        description:
        {
            type: String,
            required: true
        },
        isPublised:
        {
            type: Boolean,
            required: true,
            default: false
        },
        content: {
            type: String,
            required: true
        },
        category: {
            type: String,
            required: true
        },
        imageUrl: {
            type: String,
            required: true
        }

    }, {
    timestamps: true
});


const Blog = mongoose.model('Blog', blogSchema);

export default Blog;
