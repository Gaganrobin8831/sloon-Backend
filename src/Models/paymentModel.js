import mongoose from 'mongoose';
const { Schema } = mongoose;

const paymentSchema = new Schema({
    UserId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User'
    },
    ServiceId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Service'
    },
    items:[{
         productId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Product'
    },total:String
    }],
    payment:{
        type:Number,
        required:true
    },
    phone:String,
    paymentMethod:{
        type:String,
        required:true,
        enum:['cash','UPI','netbanking','card']
    },
    paymentStatus:{
        type:String,
        enum:['pending','failed','complete']
    },
    address:String
},{timestamps:true})


const Payment = mongoose.model('Payment',paymentSchema)
export default Payment
