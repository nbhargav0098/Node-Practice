const express = require("express");
const authMiddleware = require("../../middlewares/authMiddleware");
const getUser = require("../../controllers/user/getUser");
const logoutUser = require("../../controllers/user/logoutUser");
const updateUserProfile = require("../../controllers/user/updateUserProfile")

const router = express.Router();

router.get("/me", authMiddleware, getUser);
router.post("/logout", authMiddleware, logoutUser);
router.patch("/me", authMiddleware, updateUserProfile)

module.exports = router