import express from "express"
import env from "dotenv"
import publicRouter from "./controllers/public.js"
import auth from "./middleware/auth.js"
import "./utils/dbconnect.js"
import privateRouter from "./controllers/users/index.js"
env.config()

const port = process.env.PORT
const app = express()
app.use(express.json())


app.get("/", (req,res)=>{
    try {
        res.status(200).json({msg:"Server is running"})        
    } catch (error) {
        console.log(error);
        res.status(200).json({msg:error})
    }
})

app.use("/public", publicRouter)
app.use(auth)
app.use("/user", privateRouter)

app.listen(port,()=>{
    console.log(`Server is running at http://localhost:${port}`);
})