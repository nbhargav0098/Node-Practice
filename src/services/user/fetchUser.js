const User = require("../../models/user");

const userProjection = `_id email name phone`

const fetchUser = async (userId) => {
  const userDetails = await User.findOne({ "_id": userId }).select(userProjection);
  if(!userDetails){
     throw new Error("User not found!")
  }

  return userDetails
}

module.exports = fetchUser;