import mongoose from 'mongoose';
const { Schema } = mongoose;

const orderSchema = new Schema({

    UserId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    ServiceId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Service'

    },
   
    appointmentDate:{
        type:String,
        required: true
    },
    time:String,

    status: {
       type:String,
       enum:['booked','waiting','cancelled']
    },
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

}, { timestamps: true });

const Order = mongoose.model('Order', orderSchema);

export default Order;