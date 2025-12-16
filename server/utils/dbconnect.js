import mongoose from "mongoose"
import env from "dotenv"
env.config()


async function dbConnect(){
    try {
        const uri = process.env.URI
        await mongoose.connect(uri)
        console.log("DataBase COnnect ");
    } catch (error) {
        console.log(error);
    }
}

dbConnect()