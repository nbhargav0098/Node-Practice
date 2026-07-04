const User = require ("../../models/user");
const bcrypt = require("bcryptjs");

const signUp = async (userDetails) => {
  const emailExisting = await User.findOne({"email":userDetails.email});
  if(emailExisting){
    throw new Error('user already exists');
  }

  const hashedPassword = await bcrypt.hash(userDetails.password,10);
  const newUserDetails = {
    ...userDetails,
    password: hashedPassword
  }
  return await User.create(newUserDetails)
}

module.exports = signUp;