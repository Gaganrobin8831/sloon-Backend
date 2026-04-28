import Order from "../Models/orderModel.js";


// ✅ CREATE ORDER
export async function Register(req, res) {
    try {
        const {
            UserId,
            ServiceId,
            appointmentDate,
            time,
            status,
            payment,
            paymentMethod,
            paymentStatus,
            phone
        } = req.body;

        const order = new Order({
            UserId,
            ServiceId,
            appointmentDate,
            time,
            status,
            payment,
            paymentMethod,
            paymentStatus,
            phone
        });

        await order.save();

        return res.status(201).json(order);

    } catch (error) {
        console.log(error);
        return res.status(500).send("SERVER ERROR");
    }
}


// ✅ GET ALL ORDERS
export async function GetAll(req, res) {
    try {
        const data = await Order.find()
            .populate("UserId", "Name email")
            .populate("ServiceId");

        if (data.length === 0) {
            return res.status(404).send("NO ORDERS FOUND");
        }

        return res.status(200).json(data);

    } catch (error) {
        console.log(error);
        return res.status(500).send("SERVER ERROR");
    }
}


// ✅ GET SINGLE ORDER
export async function OneOrder(req, res) {
    const { id } = req.params;

    try {
        const data = await Order.findById(id)
            .populate("UserId", "Name email")
            .populate("ServiceId");

        if (!data) {
            return res.status(404).send("ORDER NOT FOUND");
        }

        return res.status(200).json(data);

    } catch (error) {
        console.log(error);
        return res.status(500).send("SERVER ERROR");
    }
}


// ✅ UPDATE ORDER
export async function UpdateOrder(req, res) {
    const { id } = req.params;

    try {
        // ❌ prevent userId change
        if (req.body.UserId) {
            return res.status(400).send("UserId cannot be updated");
        }

        const data = await Order.findByIdAndUpdate(
            id,
            req.body,
            { new: true } // ✅ correct option
        );

        if (!data) {
            return res.status(404).send("ORDER NOT FOUND");
        }

        return res.status(200).json(data);

    } catch (error) {
        console.log(error);
        return res.status(500).send("SERVER ERROR");
    }
}


// ✅ DELETE ORDER (BY ORDER ID)
export async function delorder(req, res) {
    const { id } = req.params;

    try {
        const deleted = await Order.findByIdAndDelete(id);

        if (!deleted) {
            return res.status(404).send("ORDER NOT FOUND");
        }

        return res.status(200).send("Deleted Successfully");

    } catch (error) {
        console.log(error);
        return res.status(500).send("SERVER ERROR");
    }
}

export async function GetUserOrders(req, res) {
    const { id } = req.params;

    try {
        const orders = await Order.find({ UserId: id })
            .populate("ServiceId");

        return res.status(200).json(orders);

    } catch (error) {
        console.log(error);
        return res.status(500).send("SERVER ERROR");
    }
}


// ✅ CANCEL ORDER (sets status to cancelled)
export async function CancelOrder(req, res) {
    const { id } = req.params;

    try {
        const data = await Order.findByIdAndUpdate(
            id,
            { status: 'cancelled' },
            { new: true }
        );

        if (!data) {
            return res.status(404).send("ORDER NOT FOUND");
        }

        return res.status(200).json(data);

    } catch (error) {
        console.log(error);
        return res.status(500).send("SERVER ERROR");
    }
}