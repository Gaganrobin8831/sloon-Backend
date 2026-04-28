import mongoose from 'mongoose';
const { Schema } = mongoose;

const productSchema = new Schema({
    productName:{
        type:String,
        
    },
    brand:String,
    price:Number,
    category:String,
    stock:Number,
    imageUrl:String

},{timestamps:true});

const Product = mongoose.model('Product',productSchema);
export default Product;