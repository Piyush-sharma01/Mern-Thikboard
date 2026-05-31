import ratelimit from "../config/upstash.js";
const rateLimtier= async(req,res, next)=>
{
try {

    const {success}= await ratelimit.limit("my-rate-limit");
    if (!success){
        return res.status(429).json({message:"too many request"});
    }
        next();

    
} catch (error) {
    console.log("rate limlt error",error);
    next(error);
    
}
}
export default rateLimtier;