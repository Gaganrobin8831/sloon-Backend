import mongoose from 'mongoose';
const { Schema } = mongoose;

const serviceSchema = new Schema({
     
    serviceName:{
        type:String,
        required:true
    },
    category:{
        type:String,
        enum:['hair','face','makeup','body','hand']
    },
    price:{
      type:Number
    },
    duration:{
        type:String
    },
    description:{
        type:String
    },
    status:{
        type:String,
        enum:["active","inactive" ]

    },
    imageUrl:String
   

},{timestamps:true})


const Service = mongoose.model('Service',serviceSchema)
export default Service
