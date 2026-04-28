import User from "../Models/userModel.js";
import Service from "../Models/serviceModel.js";
import Payment from "../Models/paymentModel.js";
import Order from "../Models/orderModel.js";
import Feedback from "../Models/feedbackModel.js";



export async function Register(req,res) {
    console.log(req.body);
    const {Name,email,password} = req.body

    try {

        const check = await User.findOne({Name})
        console.log(check);
        if (check) {
            return res.status(400).send("ALready Exists")

        }

        const option = new User({
            Name:Name,
            email,
            password,
            userType:email === "admin@gmail.com" ?  "admin":"user"
        })
        await option.save()

        return res.status(201).send(option)
        
    } catch (error) {
        console.log(error);
        return res.status(500).send("SERVER ERROR")
        
    }


}

export async function Login(req,res) {
    // console.log(req.body);
    const {email,password} = req.body

    try {

        const check = await User.findOne({email,password})
        console.log(check);
        if (!check) {
            return res.status(400).send("Not Found")

        }

        return res.status(201).send(check)
        
    } catch (error) {
        console.log(error);
        return res.status(500).send("SERVER ERROR")
        
    }

}

export async function GetAll(req,res){
    try {
        
        const data = await User.find()
        if(data.length == 0){
           return res.status(404).send("NOT FOUND")
        }
            return res.status(200).send(data)
        
        
    } catch (error) {
        console.log(error)
        return res.status(500).send("SERVER ERROR")
        
    }
}

export async function OneUser(req,res){
    const{id} =req.params
    try {
        
        const data = await User.findById(id)
        // const data =await User.findOne({-id:id})
        if(data.length == 0){
           return res.status(404).send("NOT FOUND")
        }
            return res.status(200).send(data)
        
        
    } catch (error) {
        console.log(error)
        return res.status(500).send("SERVER ERROR")
        
    }
}

export async function UpdateUser(req,res){
    const{id} =req.params
    try {
       
        const data = await User.findByIdAndUpdate({_id:id},req.body,{returnDocument:'after'})
        // const data =await User.findOne({-id:id})
        if(!data){
           return res.status(404).send("Something Wrong")
        }
            return res.status(200).send(data)
        
        
    } catch (error) {
        console.log(error)
        return res.status(500).send("SERVER ERROR")
        
    }
}

export async function delUser(req,res){
    const{id} =req.params
    try {
        await Service.deleteMany({UserId:id})
        await Payment.deleteMany({UserId:id})
        await Order.deleteMany({UserId:id})
        await Feedback.deleteMany({UserId:id})



        const check=await User.findByIdAndDelete({_id:id})
        if(!check){
            return res.status(400).send("Something Wrong")
        }
        return res.status(200).send("delete Successfully")
        
    } catch (error) {
        console.log(error)
        return res.status(500).send("SERVER ERROR")
        
    }
}