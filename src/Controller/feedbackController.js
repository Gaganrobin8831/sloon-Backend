import Feedback from "../Models/feedbackModel.js";

export async function Register(req, res) {
  const { Name, email, message, rating } = req.body;

  try {
    const option = new Feedback({
      Name,
      email,
      message,
      rating
    });

    await option.save();
    return res.status(201).send(option);

  } catch (error) {
    console.log(error);
    return res.status(500).send("SERVER ERROR");
  }
}
export async function GetAll(req, res) {
  try {
    const data = await Feedback.find();

    if (!data || data.length === 0) {
      return res.status(404).send("No feedback found");
    }

    return res.status(200).json(data);

  } catch (error) {
    console.log(error);
    return res.status(500).send("SERVER ERROR");
  }
}

export async function OneFeedback(req, res) {
  const { id } = req.params;

  try {
    const data = await Feedback.findById(id);

    if (!data) {
      return res.status(404).send("NOT FOUND");
    }

    return res.status(200).json(data);

  } catch (error) {
    console.log(error);
    return res.status(500).send("SERVER ERROR");
  }
}

export async function UpdateFeedback(req,res){
    const{id} =req.params
    try {
        if (req.body.userid) {
            return res.status(400).send("userid Can not update")
        }
        const data = await Feedback.findByIdAndUpdate(id,req.body,{returnDocument:'after'})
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
export async function delfeedback(req, res) {
  const { id } = req.params;

  try {
    const check = await Feedback.findByIdAndDelete(id);

    if (!check) {
      return res.status(400).send("Something Wrong");
    }

    return res.status(200).send("Deleted Successfully");

  } catch (error) {
    console.log(error);
    return res.status(500).send("SERVER ERROR");
  }
}