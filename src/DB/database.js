// Using ES6 imports
import mongoose from 'mongoose';

export async function ConnectDB() {
    try{
    const conintance = await mongoose.connect("mongodb://localhost:27017/saloon")
    console.log(`MONGODB RUN ON ${conintance.connection.host}`);

    }catch(error){
        console.log(error)
    }
}