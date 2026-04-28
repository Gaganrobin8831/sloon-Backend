import mongoose from 'mongoose';
const { Schema } = mongoose;

const userSchema = new Schema({
    Name:{
        type:String,
        
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
   
    password:String,
    token:String,
    userType:{
        type:String,
        enum:['user','admin'],
        default:'user'
    },
    status:{
        type:String,
        enum:["activate","deactivate" ]

    },

},{timestamps:true})


const User = mongoose.model('User',userSchema)
export default User