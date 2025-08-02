import jwt from 'jsonwebtoken'
const authMiddleware=async(req,res,next)=>{
    const {token}=req.headers;
    if(!token){
        return res.json({success:false,message:"Not Authorised User Credential"})
    }
    try{
        const token_dec=jwt.verify(token,process.env.JWT_SECRET)
        req.body.userId=token_dec.id;
        next();
    }
    catch(e){
        console.log(e);
        res.json({success:false,message:"Error"})
    }
}
export default authMiddleware