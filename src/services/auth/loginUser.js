const User = require("../../models/user");
const bcrypt = require("bcryptjs");

const loginUser = async (data) => {
  const {email, password} = data;
  const userSignedUp = await User.findOne({email}).select("+password");
  

  if(!userSignedUp) {
    throw new Error("invalid credentials");
  }

  const isPasswordMatched = await bcrypt.compare(password, userSignedUp.password);

  if(!isPasswordMatched) throw new Error("invalid credentials");

  return userSignedUp;
}

module.exports = loginUser;