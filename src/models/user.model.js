const mongoose = require('mongoose');
const bcrypt = require('bcryptjs')


const userSchema = mongoose.Schema({
   email:{
      type:String,
      required :[true,"email is required for creating a user"],
      trim: true,
      lowercase:true,
      match: [
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      "Please enter a valid email address"
    ],
    unique:[true,'a user with this email already exists']
   },
   name:{
      type:String,
      required :[true,'name is required field for creating an account'],

   },
   password:{
      type:String,
      required:[true,'password is required for creating an account'],
      minlength: [6,'password should have atleast 6 characters'],
      select:false,

   },
   
},{timestamps:true})

userSchema.pre('save',async function(){
   if(!this.isModified("password")) return next;

   const hash = await bcrypt.hash(this.password,10);
   this.password = hash;

   return ;

})

userSchema.methods.comparePassword = async function(password){
   return await bcrypt.compare(password,this.password);

}

const userModel = mongoose.model("user",userSchema)

module.exports = userModel;