const express=require('express');
const router=express.Router();
const bcrypt=require('bcrypt');
const User=require('../models/user');
const {generateToken,verifyToken}=require('../tokenHelper.js');

const hashPassword=async(password)=>{
    const saltRounds=2;
    return await bcrypt.hash(password,saltRounds);
}

const checkPassword=async(password,hashedPassword)=>{
    console.log(password);
    console.log(hashedPassword);
    return await bcrypt.compare(password,hashedPassword);
}
router.post('/register',async(req,res)=>{
    const {email,password}=req.body;


    // const hashedPassword=await hashPassword(password);
    // console.log("hashed password:",hashedPassword);
    // const checkedPassword= await checkPassword(password,hashedPassword);
    // console.log("checked password returns:",checkedPassword);

    User.create({email,password})
    .then((entry)=>{
        console.log("User created:",entry);
    });

    res.json({
        message:"user registered Successfully",
        // password :hashedPassword,
        // checked:checkedPassword
    });
});

router.post('/login',async (req,res)=>{
    
    // const user=req.body; //assuming req body has all the credentials
    // we can also use
    const {email,password}=req.body;
    const user=await User.findOne({email}).select('+password');
    console.log(user);
    console.log(password);
    if(!user){
        res.status(404).json({
            message:"User not found"
        });
    }
    // const checkedPassword=checkPassword(password,user.password);
    // console.log("checkedPassword",checkedPassword);
    const isMatch=await user.comparePassword(password,user.password);
    if(!isMatch){
        res.status(401).json({
            message:"Invalid credentials"
        });
    }
    res.json({
        message:"User logged in successfully"
    });
    // const token=generateToken({id,name,role});
    // res.json({ message:'User logged in successfully', token});
});

module.exports=router;