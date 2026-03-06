const express=require('express');
const mongoose=require('mongoose');
const taskRoutes=require('./routes/task');
const userRoutes=require('./routes/user');
const app=express();
app.use(express.json());

const MONGO_URI='mongodb+srv://nikhil2000soni_db_user:DuhAKl38DKXMXDbo@cluster0.ozmvis8.mongodb.net/?appName=Cluster0';
mongoose.connect(MONGO_URI,{
}).then(()=>{
    console.log('connected to the db')
}).catch((err)=>console.log("unable to connect db",err));

app.use('/api/tasks',taskRoutes);
app.use('/api/user',userRoutes);




 
app.listen(3000,()=>{
    console.log(`Server is listening on http://localhost:3000`);
});

