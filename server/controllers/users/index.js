import express from "express"
import "../../models/Users/User.js"
import "../../models/Blogs/Blogs.js"
import userModel from "../../models/Users/User.js"
import blogModel from "../../models/Blogs/Blogs.js"

const router = express.Router()

//get all users

router.get("/getall", async (req,res)=>{
    try {
        const allUsers = await userModel.find()
        res.status(200).json({success:true, allUsers})
    } catch (error) {
        console.log(error);
        res.status(500).json({msg:error})
    }
})


// get user by id 

router.post("/:id", async (req,res)=>{
    try {
        const users = await userModel.findById(req.params.id)
        if(!users){
            return res.status(200).json({msg:"User not found"})
        }
        res.status(200).json({success:true, users})
    } catch (error) {
        console.log(error);
        res.status(500).json({msg:error})
    }
})

// update user by id 

router.put("/update/:id", async (req,res)=>{
    try {
        const updated = await userModel.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new:true}
        )
        if(!updated){
            return res.status(404).json({msg:"user not found"})
        }
        res.status(200).json({ success: true, updated });
    } catch (error) {
        console.log(error);
        res.status(500).json({msg:error})
    }
})

// delete by id 


router.delete("/delete/:id", async (req,res)=>{
    try {
        const deleted = await userModel.findByIdAndDelete(req.params.id)
        if(!deleted){
            return res.status(404).json({msg:"user not found"})
        }
        res.status(200).json({ success: true, deleted ,msg:"user deleted"});
    } catch (error) {
        console.log(error);
        res.status(500).json({msg:error})
    }
})


// delete all users 

router.delete("/deleteall", async (req,res)=>{
    try {
        await userModel.deleteMany({})
        res.status(200).json({ success: true, msg:"All users deleted successfully" });
    } catch (error) {
        console.log(error);
        res.status(500).json({msg:error})
    }
})



/// blog apis 


// creating blog 

router.post("/create", async (req,res)=>{
    try {
        let{title,description,content} =req.body;
        const userId = req.user.id;

        if(title || description || content){
            return res.status(400).json({msg:"allfields are required"});

        }

        let finalCreate = {
            title,
            description,
            content,
            user_id:userId
        }
        await blogModel.create(finalCreate)
        res.status(200).json({msg:"Blog created successfully"});
        
    } catch (error) {
        console.log(error);
        res.status(500).json({msg:error});
    }
})


export default router 