import mongoose from 'mongoose';
const { Schema } = mongoose;

const feedbackSchema = new Schema({
   Name:{
    type:String,
   
   },
   email:{
    type:String,
   },
   

    message: {
        type: String,
        required: true
    },

    rating: {
        type: Number,
        min: 1,
        max: 5,
        required: true
    }

}, { timestamps: true });

const Feedback = mongoose.model('Feedback', feedbackSchema);

export default Feedback;