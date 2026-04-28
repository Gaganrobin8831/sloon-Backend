import Service from "../Models/serviceModel.js";

export async function Register(req,res) {
    console.log(req.body);
    const {serviceName,category,price,duration,description,imageUrl} = req.body

    try {

        const check = await Service.findOne({serviceName})
        if (check) {
            return res.status(400).send("ALready Exists")

        }

        const option = new Service({
           
           serviceName,
           category,
           price,
           duration,
           description,
           imageUrl
        })
        await option.save()

        return res.status(201).send(option)
        
    } catch (error) {
        console.log(error);
        return res.status(500).send("SERVER ERROR")
        
    }

}

export async function ServiceAdd(req,res) {
    console.log(req.body);
    const {serviceName,category,price,duration,description,imageUrl} = req.body

    try {

        const check = await Service.findOne({serviceName})
        if (check) {
            return res.status(400).send("ALready Exists")

        }

        const option = new Service({
           
           serviceName,
           category,
           price,
           duration,
           description,
           imageUrl
        })
        await option.save()

        return res.status(201).send(option)
        
    } catch (error) {
        console.log(error);
        return res.status(500).send("SERVER ERROR")
        
    }

}



export async function GetAll(req,res){
    try {
        
        const data = await Service.find()
        if(data.length == 0){
           return res.status(404).send("NOT FOUND")
        }
            return res.status(200).send(data)
        
        
    } catch (error) {
        console.log(error)
        return res.status(500).send("SERVER ERROR")
        
    }
}

export async function OneService(req,res){
    const{id} =req.params
    try {
        
        const data = await Service.findById(id)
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
export async function UpdateService(req,res){
    const{id} =req.params
    try {
        if (req.body.category) {
            return res.status(400).send("category not update")
        }
        const data = await Service.findByIdAndUpdate({_id:id},req.body,{returnDocument:'after'})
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

export async function delservice(req,res){
    const{id} =req.params
    try {
        await Service.deleteMany({UserId:id})



        const check=await Service.findByIdAndDelete({_id:id})
        if(!check){
            return res.status(400).send("Something Wrong")
        }
        return res.status(200).send("delete Successfully")
        
    } catch (error) {
        console.log(error)
        return res.status(500).send("SERVER ERROR")
        
    }
}