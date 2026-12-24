import User from "../models/user.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const register = async(req,res) => {
    try {

        const {name , email , password} = req.body;

        if(!name || !email || !password){
            return res.status(404).json({
                success : false,
                message : "You have to provide all 3 details to register" 
            })
        }

        const userFromDb = await User.findOne({email});

        if(userFromDb) {
            return res.status(400).json({
                success : false,
                message : "User already exist"
            })
        }


        const hashedPassword = await bcrypt.hash(password,10);
        
        await User.create({name , email , password : hashedPassword})

        return res.status(201).json({
            success : true,
            message :"Your registration is successful"
        })
        
    } catch (error) {
        return res.status(400).json({
            success : false,
            message : error.message
        })
    }
}
export const registerAdmin = async(req,res) => {
    try {

        const {name , email , password} = req.body;

        if(!name || !email || !password){
            return res.status(404).json({
                success : false,
                message : "You have to provide all 3 details to register" 
            })
        }

        const userFromDb = await User.findOne({email});

        if(userFromDb) {
            return res.status(400).json({
                success : false,
                message : "User already exist"
            })
        }

      const AdminMail = process.env.AdminMail;
      const AdminPass = process.env.AdminPass;

      if(AdminMail !== email || AdminPass !== password){
         return res.status(400).json({
            Success : 'False',
            MEssage : "You cannot register as admin"
         }
         )
      }


        const hashedPassword = await bcrypt.hash(password,10);
        
        await User.create({name , email , password : hashedPassword , role:'admin'})

        return res.status(201).json({
            success : true,
            message :"Your Admin registration is successful"
        })
        
    } catch (error) {
        return res.status(400).json({
            success : false,
            message : error.message
        })
    }
}







export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Please provide both email and password"
            });
        }

        const userFromDb = await User.findOne({ email });

        if (!userFromDb) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        const isPasswordMatch = await bcrypt.compare(password, userFromDb.password);

        if (!isPasswordMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        const token = jwt.sign(
            { id: userFromDb._id , role: userFromDb.role},
            process.env.JWT_SECRET, 
            { expiresIn: "7d" }
        );

        return res.status(200).json({
            success: true,
            message: "Login successful",
            token: token,
            user: {
                id: userFromDb._id,
                name: userFromDb.name,
                email: userFromDb.email,
                role: userFromDb.role
            }
        });
        
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};