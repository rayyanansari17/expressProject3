import express from "express"
import bcrypt from "bcrypt"
import userModel from "../models/Users/User.js"
import jwt from "jsonwebtoken"
import env from "dotenv"
env.config()


const router = express.Router()

router.post("/register", async(req,res)=>{
    try {
        let {fullname, email,phone, password} = req.body;
        
        let duplicateEmail = await userModel.findOne({email})
        let duplicatePhone = await userModel.findOne({phone})
        if(duplicateEmail || duplicatePhone){
            return res.status(403).json({msg: "user already exist"})
        }
        let hash = await bcrypt.hash(password,10)

        let finalInput ={
            fullname,
            email,
            phone,
            password:hash
        };
        await userModel.create(finalInput)
        res.status(200).json({msg:"user registered successfully "})

    } catch (error) {
        console.log(error);
        res.status(500).json({msg:error})
    }
})


router.post("/login", async(req,res)=>{
    try {
        let {email,password} = req.body
        if(!email || !password){
            return res.status(400).json({msg:"invalid credentials"})
        }
        let user = await userModel.findOne({email})
        console.log(user);
        if(!user){
            return res.status(400).json({msg:"please register first!"})
        }
        const ismatch = await bcrypt.compare(password,user.password)

        if(!ismatch){
            res.status(400).json({msg:"invalid credentials"})
        }
        let payload ={
            id :user._id,
            email,
        }
        const token = jwt.sign(payload,process.env.JWT_SECRET,{expiresIn:"1d"})
        res.status(200).json({msg:"login successfull", token:token})
    } catch (error) {
        console.log(error);
        res.status(500).json({msg:error})
    }
})

export default router
