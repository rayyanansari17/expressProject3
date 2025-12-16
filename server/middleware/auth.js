import jwt from "jsonwebtoken"
import dotenv from "dotenv"
dotenv.config()

function auth(req,res,next){
    try {
        const token = req.headers.authorization?.split(" ")[1]
        console.log(token );
        if(!token){
            return res.status(401).json({msg:"access denied, no token provided"})
        }

        const decodeObject = jwt.verify(token,process.env.JWT_SECRET)
        console.log(decodeObject);
        if(!decodeObject){
            return res.status(400).json({msg:"Invalid token id "})
        }

        req.user = decodeObject;
        next();
    } catch (error) {
        console.log(error);
    }
}

export default auth