import Payment from "../Models/paymentModel.js";

// CREATE PAYMENT
export async function Register(req, res) {
  try {
    const {
      UserId,
     
      items,
      payment,
      paymentMethod,
      paymentStatus,
      address,
      phone
    } = req.body;

    const newPayment = new Payment({
      UserId,
     
      items,
      payment,
      paymentMethod,
      paymentStatus,
      address,
      phone
    });

    await newPayment.save();

    return res.status(201).json(newPayment);
  } catch (error) {
    console.log(error);
    return res.status(500).send("SERVER ERROR");
  }
}

// GET ALL
export async function GetAll(req, res) {
  try {
    const data = await Payment.find().populate("UserId ServiceId items.productId");

    if (!data.length) {
      return res.status(404).send("NOT FOUND");
    }

    return res.status(200).json(data);
  } catch (error) {
    console.log(error);
    return res.status(500).send("SERVER ERROR");
  }
}

// GET ONE
export async function OnePayment(req, res) {
  const { id } = req.params;

  try {
    const data = await Payment.findById(id).populate("UserId ServiceId items.productId");

    if (!data) {
      return res.status(404).send("NOT FOUND");
    }

    return res.status(200).json(data);
  } catch (error) {
    console.log(error);
    return res.status(500).send("SERVER ERROR");
  }
}

// UPDATE
export async function UpdatePayment(req, res) {
  const { id } = req.params;

  try {
    if (req.body.UserId) {
      return res.status(400).send("UserId cannot be updated");
    }

    const data = await Payment.findByIdAndUpdate(
      id,
      req.body,
      { new: true } // ✅ correct option
    );

    if (!data) {
      return res.status(404).send("NOT FOUND");
    }

    return res.status(200).json(data);
  } catch (error) {
    console.log(error);
    return res.status(500).send("SERVER ERROR");
  }
}

// DELETE
export async function delpayment(req, res) {
  const { id } = req.params;

  try {
    const deleted = await Payment.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).send("NOT FOUND");
    }

    return res.status(200).send("Deleted Successfully");
  } catch (error) {
    console.log(error);
    return res.status(500).send("SERVER ERROR");
  }
}