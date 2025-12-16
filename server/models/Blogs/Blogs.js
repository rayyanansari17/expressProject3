import mongoose from "mongoose"


const blogSchema = new mongoose.Schema(
    {
        userId:{
            type:String,
            required:true
        },
        title:{
            type:String,
            required:true,
            trim:true,
        },
        description:{
            type:String,
            trim:true,
        },
        content:{
            type:String,
            required:true,
        },
        user_id:{
            type: mongoose.Schema.Types.ObjectId
        }
    },
    {
        timestamps:true,
    }
)

const blogModel = mongoose.model("blogs",blogSchema)

export default blogModel