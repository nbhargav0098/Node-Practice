const signUpService = require("../../services/auth/signup")

const signup = async (req,res)=>{
  try {
    const { name, phone, password, email } = req.body;
    const userData = { name, phone, password, email };
    const signUpUser = await signUpService(userData);
    res.status(201).json({message: "user created successfully", userId: signUpUser._id});
  } catch (error) {
    if(error.message === "user already exists") return res.status(400).json({message: error.message});
    res.status(500).json({message: error.message})
  }
}

module.exports = signup;