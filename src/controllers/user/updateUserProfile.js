const updateUserDetails = require("../../services/user/updateUserDetails");

const allowedFields = ["name","phone"];

const updateUserProfile = async (req,res) => {
  try {
    const {name, phone} = req.body || {};
    const updates = Object.keys(req.body);
    const isValidOperation = updates.every((update)=> allowedFields.includes(update))
    if(!isValidOperation){
      return res.status(400).json({message: "Invalid fields"})
    }
    if (updates.length === 0) {
      return res.status(400).json({ message: "No update fields provided" });
    }

    const updatedUser = await updateUserDetails(req.user.userId, {name,phone});
    res.status(200).json({message: "user updated successfully", user: updatedUser});
  } catch (error) {
    res.status(500).json({ message : error.message})
  }
}

module.exports = updateUserProfile;