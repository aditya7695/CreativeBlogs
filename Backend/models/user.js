import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Name is Required for Each User"],
            trim: true
        },
        email: { 
            type: String,
            required: true,
            unique: [true, "Email already Exist"],
            lowercase: true
        },
        role: {
            type: String,
            enum: ['user', 'admin'],
            default: 'user'
        },
        password:
        {
            type: String,
            required: true
        }
    }, {
    timestamps: true 
});

const User = mongoose.model('User', userSchema);

export default User;
