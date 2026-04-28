import Product from "../Models/productModel.js";

export async function Register(req, res) {
    console.log(req.body);
    const { productName,brand,price,category,stock,imageUrl } = req.body

    try {

        const check = await Product.findOne({ productName })
        if (check) {
            return res.status(400).send("ALready Exists")

        }

        const option = new Product({

            productName ,
            brand,
            price,
            category,
            stock,
            imageUrl
        })
        await option.save()

        return res.status(201).send(option)

    } catch (error) {
        console.log(error);
        return res.status(500).send("SERVER ERROR")

    }

}

export async function AddProduct(req,res) {
    console.log(req.body);
    const {productName,brand,price,category,stock,imageUrl} = req.body

    try {

        const check = await Product.findOne({productName})
        if (check) {
            return res.status(400).send("ALready Exists")

        }

        const option = new Product({
           
            productName ,
            brand,
            price,
            category,
            stock,
            imageUrl

        })
        await option.save()

        return res.status(201).send(option)
        
    } catch (error) {
        console.log(error);
        return res.status(500).send("SERVER ERROR")
        
    }

}


export async function GetAll(req, res) {
    try {

        const data = await Product.find()
        if (data.length == 0) {
            return res.status(404).send("NOT FOUND")
        }
        return res.status(200).send(data)


    } catch (error) {
        console.log(error)
        return res.status(500).send("SERVER ERROR")

    }
}

export async function OneProduct(req, res) {
    const { id } = req.params
    try {

        const data = await Product.findById(id)
        // const data =await User.findOne({-id:id})
        if (data.length == 0) {
            return res.status(404).send("NOT FOUND")
        }
        return res.status(200).send(data)


    } catch (error) {
        console.log(error)
        return res.status(500).send("SERVER ERROR")

    }
}
export async function UpdateProduct(req, res) {
    const { id } = req.params
    try {
        if (req.body.category) {
            return res.status(400).send("category not update")
        }
        const data = await Product.findByIdAndUpdate({ _id: id }, req.body, { returnDocument: 'after' })
        // const data =await User.findOne({-id:id})
        if (!data) {
            return res.status(404).send("Something Wrong")
        }
        return res.status(200).send(data)


    } catch (error) {
        console.log(error)
        return res.status(500).send("SERVER ERROR")

    }
}

export async function delProduct(req, res) {
    const { id } = req.params
    try {
        await Product.deleteMany({ UserId: id })



        const check = await Product.findByIdAndDelete({ _id: id })
        if (!check) {
            return res.status(400).send("Something Wrong")
        }
        return res.status(200).send("delete Successfully")

    } catch (error) {
        console.log(error)
        return res.status(500).send("SERVER ERROR")

    }
}