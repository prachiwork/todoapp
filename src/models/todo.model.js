import mongoose from 'mongoose'

const todoSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    },
    isCompleted:{
        type:Boolean,
        required:true,
        default:false
    }
},{timestamps:true})

const todoModel = mongoose.model('Todo',todoSchema)
export default todoModel