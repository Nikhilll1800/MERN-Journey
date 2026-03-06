const express=require('express');
require('dotenv').config();
const mongoose=require('mongoose');
const taskRoutes=require('./routes/task');
const userRoutes=require('./routes/user');
const app=express();
app.use(express.json());

const MONGO_URI=process.env.MONGO_URI;
mongoose.connect(MONGO_URI,{
}).then(()=>{
    console.log('connected to the db')
}).catch((err)=>console.log("unable to connect db",err));

app.use('/api/tasks',taskRoutes);
app.use('/api/user',userRoutes);




 
app.listen(3000,()=>{
    console.log(`Server is listening on http://localhost:3000`);
});

