const User = require("../../models/user")
const updateUserDetails = async(id,details) => {
  const updatedUser = await User.findByIdAndUpdate(id, details, {
    new: true,
    runValidators: true
  });

  return updatedUser;
}

module.exports = updateUserDetails;