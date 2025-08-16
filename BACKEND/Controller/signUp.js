
const User = require("../Model/userModel");

const bcrypt = require("bcrypt");

exports.signUp = async(req,res)=>{
      try{

          const {firstName,lastName,email,password,confirmPassword} = req.body;
          

          if(!firstName || !lastName)
          {
            if(!firstName)
            {
               return res.status(400).json({
                success:false,
                message:"Enter first Name."
            })
            }else if(!lastName){
             return res.status(400).json({
                success:false,
                message:"Enter Last Name."
            })
            }
          }

          if(!email)
          {
            return res.status(400).json({
                success:false,
                message:"Enter email"
            })
          };

          if(password !== confirmPassword)
          {
            return res.status(400).json({
                success:false,
                message:"password Not match."
            })
          };

          //ek baar dekh lo user pahle se to nhi hai

          const isUserExist = await User.findOne({email});

          if(isUserExist)
          {
            return res.status(400).json({
                success:false,
                message:"User Already exist."
            })
          };

          //ager user exist nhi kar rha hai to password ko hash karo

          const setPassword = await bcrypt.hash(password,10);

          //ab user ko create kar do

          const newUser = await User.create({
              firstName,
              lastName,
              password:setPassword,
              email
          })

          return res.status(201).json({
            success:true,
            message:"Account Created Successfully.",
            user:newUser
          })

      }catch(err){
          console.error("Problem in sign up",err.message);
          res.status(500).json({
            success:false,
            message:"Problem while SignUp"
          })
      }
}