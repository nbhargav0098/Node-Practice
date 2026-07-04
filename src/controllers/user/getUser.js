const fetchUser = require("../../services/user/fetchUser");
const getUser = async (req, res) => {
  const { userId } = req.user;
  try {
    const userDetails = await fetchUser(userId);
    res.status(200).json({message: "Successfully fetched user!", user: userDetails})
  } catch (error) {
    if (error.message === "User not found!") return res.status(404).json({message: error.message})
    res.status(500).json({ message: error.message })
  }
}

module.exports = getUser;