const mongoose=require('mongoose');
const bcrypt=require('bcrypt');

const userSchema=new mongoose.Schema({
    name:{
        type:String,
        // required:[true,"Name is required"],
        trim:true
    },
    email:{
        type:String,
        required:[true,"Email is required"],
        unique:true,
        lowercase:true,
        trim:true,
        match:[/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,"Please fill a valid email address"]
    },
    password:{
        type:String,
        required:[true,"Password is required"],
        minlength:[6,"Password must be at least 6 characters long"],
    select:false // dont include password field in query results by default
    },
    role:{type:String,
        enum:["user","admin"],
        default:"user"
    },
    refreshToken:{
        type:String,
        select:false // dont include refreshToken field in query results by default
    },
    createdAt:{
        type:Date,
        default:Date.now
    }
});

userSchema.pre('save',async function(next){
    if(!this.isModified('password')) return next();
    try{
        const salt=await bcrypt.genSalt(10);
        this.password=await bcrypt.hash(this.password,salt);
        // next();
    }catch(err){
        next(err);
    }
});

userSchema.methods.comparePassword=async function(candidatePassword){
    console.log("hashed password",this.password);
    console.log("Password",candidatePassword);
    return await bcrypt.compare(candidatePassword,this.password);
};
const User=mongoose.model('User',userSchema);
module.exports=User;
