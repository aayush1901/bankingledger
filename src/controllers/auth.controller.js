const userModel = require('../models/user.model.js');
const jwt = require('jsonwebtoken');


/**
 * - user register controller
 * - POST /api/auth/register
 */
async function userRegisterController(req,res,next){
   const {email,password,name}= req.body;

   const isExists = await userModel.findOne({email:email});

   if(isExists){
      return res.status(422).json({Message:'A user with the given email already exists',Status:'Failed'});
   }

   const user = await userModel.create({email,password,name});

   const token = jwt.sign({userId:user._id,},process.env.JWT_SECRET,{expiresIn:"3d"});
   res.cookie("token",token);
   res.status(201).json({msg:"success",user:{
      _id:user._id,
      email:user.email,
      name:user.name
   },token});



}
/**
 * - User Login Controller
 * - POST /api/auth/login
 */

async function userLogin(req,res,next){
   const {email,password}=req.body;
   if(!email || !password){
      return res.status(400).json({msg: 'BOTH EMAIL AND PASSWORD ARE REQUIRED FOR THE LOGIN'});
   }

   const user = await userModel.findOne({email:email}).select('+password');
   if(!user){
      return res.status(400).json({msg:'EMAIL OR PASSWORD IS INVALID'});
   }

   const isValidPassword = user.comparePassword(password);
   if(!isValidPassword){
      return res.status(404).json({msg:'EMAIL OR PASSWORD IS INVALID'});
   }

   const token = jwt.sign({userId:user._id},process.env.JWT_SECRET,{expiresIn:'3d'});
   res.cookie("token",token);
   res.status(200).json({msg:"success",user:{
      _id:user._id,
      email:user.email,
      status:'logged In',
      name:user.name
   },token});

}

module.exports ={ userRegisterController,userLogin};