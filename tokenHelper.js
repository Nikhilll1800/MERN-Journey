const jwt=require('jsonwebtoken');
const secretKey='mysecretkey';
const generateToken=(payload)=>{
    return jwt.sign(payload,secretKey,{expiresIn:'1h'});
};

const verifyToken=(token)=>{
    try{
        return jwt.verify(token,secretKey);
    }
    catch(err){
        return null;
    }
};
module.exports={generateToken,verifyToken};
