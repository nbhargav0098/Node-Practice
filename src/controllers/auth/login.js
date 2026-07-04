const loginUser = require("../../services/auth/loginUser");
const jwt = require("jsonwebtoken");

const login = async (req,res) => {
  try {
    const {email, password} = req.body;
    
    const loggedInUser = await loginUser({email,password});
    const token = jwt.sign({userId: loggedInUser._id, email: loggedInUser.email, role:loggedInUser.role}, process.env.JWT_SECRET, { expiresIn: "1d"});
    
    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: 24*60*60*1000,
    })
    res.status(200).json({message: "login successful"});


  } catch (error) {
    if(error.message === "invalid credentials"){
      return res.status(401).json({message: error.message})
    }
    res.status(500).json({message: error.message})
  }
}

module.exports = login;