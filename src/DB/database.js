// Using ES6 imports
import dotenv from 'dotenv'
dotenv.config()
import mongoose from 'mongoose';


export async function ConnectDB() {
    try{
    const conintance = await mongoose.connect(process.env.MONGODB_URI)
    console.log(`MONGODB RUN ON ${conintance.connection.host}`);

    }catch(error){
        console.log(error)
    }
}
