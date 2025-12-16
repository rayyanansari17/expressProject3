import mongoose from "mongoose"

const userSchema = new mongoose.Schema(
    {
        fullname:{
            type:String,
            required:true,
            trim:true,
        },
        email:{
            type:String,
            required:true,
            unique:true,
            trim:true,
            lowercase:true,
        },
        phone:{
            type:String,
            required:true,
            unique:true,
        },
        password:{
            type:String,
            required:true,
        }
    },
    {
        timestamps:true,
    }
)

const userModel = mongoose.model("user",userSchema)

export default userModel