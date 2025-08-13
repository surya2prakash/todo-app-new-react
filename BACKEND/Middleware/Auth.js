
const jwt = require("jsonwebtoken");


exports.auth = async(req,res,next)=>{
    try{
          const token = req.cookies.token ;

          

          if(!token)
          {
            return res.status(400).json({
                success:false,
                message:"Token missing."
            })
          }

          const payload =  jwt.verify(token,process.env.JWT_SECRET);
          if(!payload)
          {
            return res.status(500).json({
                success:false,
                message:"Invalid Token"
            })
          }

          req.payload = payload;

          next();
    }catch(err){
        console.error("Problem in Auth",err.message);
        return res.status(500).json({
            success:false,
            message:"Problem in middleware"
        })

    }

}