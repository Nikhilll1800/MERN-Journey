const mongoose=require('mongoose');
// const { StrictMode } = require('react');

const taskSchema=new mongoose.Schema({
    title:{type:String,required:[true,"Title is required"],trim:true,maxLength:[100,"Title cannot exceed 100 characters"]},
    description:{type:String,trim:true,maxLength:[500,"Description cannot exceed 500 characters"]},
    completed:{type:Boolean,default:false},
    priority:{type:String,enum:["Low","Medium","High"],default:"Medium"},
    dueDate:{type:Date},
},{
    timestamps:true ,//adds createdAt and updatedAt fields automatically
    strict:false
});
module.exports=mongoose.model('Task',taskSchema); // create a collection named 'tasks' in MongoDB and export the model for use in other parts of the application

