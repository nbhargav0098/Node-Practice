const logoutUser = (req, res) => {
  res.clearCookie("token",{
    httpOnly: true,
    secure: false,
    sameSite: "lax"
  });

  res.status(200).json({message: "logout successful"});
}

module.exports = logoutUser;