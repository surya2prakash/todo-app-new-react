

const User = require("../Model/userModel");

const bcrypt = require("bcrypt");

const jwt = require("jsonwebtoken");



require("dotenv").config();

exports.userLogin = async(req,res)=>{
    try{
        const {email,password} = req.body;

        if(!email)
        {
            return res.status(400).json({
                success:false,
                message:"Enter the email"
            })
        };

        if(!password)
        {
            return res.status(400).json({
                success:false,
                message:"Enter password"
            })
        };

        //user ko check karo exist karta hai yaa nhi

        const isExist = await User.findOne({email});

        if(!isExist){
            return res.status(500).json({
                success:false,
                message:"User Not exist . Create Account"
            })
        };

        //ager user exist kar rha hai to password check kro

        const checkPassword = await bcrypt.compare(password,isExist.password);
          
        if(!checkPassword)
        {
            return res.status(400).json({
                success:false,
                message:"Worng Password"
            })
        };
       
        isExist.password = undefined;
     
        const payload ={
              id : isExist._id,
              email:isExist.email

        }

        const token = jwt.sign(payload,process.env.JWT_SECRET,{expiresIn:'2h'})

        //ager password match ho gya hai to login show kro

        return res.cookie("token",token,{
            httpOnly:true,
            secure:true,
            maxAge:2*60*60*1000

        }).status(200).json({
            success:true,
            message:"User login successfully..",
            token
        })

    }catch(err){
        console.error("Problem in login",err.message);
        return res.status(500).json({
            success:false,
            message:"Unable to login"
        })

    }
}