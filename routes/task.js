const express=require('express');
const router=express.Router();
const Task=require('../models/Task');


router.post('/',async(req,res)=>{
try{

    console.log("Received request body:", req.body);
    
    // my https request will have the details of the task in the body, so I will create a new task using that data
    const task=new Task({
        title:req.body.title,
        description:req.body.description,
        priority:req.body.priority,
        dueDate:req.body.dueDate
    });
    const savedTask=await task.save();
    console.log("Saved task:", savedTask);
    res.status(201).json({
        success:true,
        message:"Task created successfully",
        data:savedTask
    });
}
catch(err){
    console.error("Error creating task:", err);
    res.status(400).json({
        success:false,
        message:"Error creating task",
        error:err.message
    });
}
});


router.get('/',async(req,res)=>{
    try{
        // const tasks=await Task.find().sort({createdAt:-1});// sort tasks by createdAt in descending order
        // we can also use
        const tasks=await Task.find();
        console.log(`total Fetched tasks:${tasks.length}`);
        console.log("Fetched tasks:", tasks);   
        res.json({
            success:true,
            count:tasks.length,
            data:tasks
        });
    }catch(err){
        console.error("Error fetching tasks:", err);
        res.status(500).json({
            success:false,
            message:"Error fetching tasks",
            error:err.message
        });
    }
        });


router.get('/:id',async(req,res)=>{
    try{
        console.log('fetching task with id',req.params.id);
        const task=await Task.findById(req.params.id);
        if(!task){
            console.log("task not found");
            return res.status(404).json({
                success:false,
                message:"Task not found"
            });
        }
        console.log("task found",task);
        res.json({
            success:true,
            data:task
        });
    }catch(error){
        console.log("error while fetching by id",error.message);
        res.status(500).json({
            success:false,
            message:error.message
        });
    };

});

module.exports=router;