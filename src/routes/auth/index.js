const express = require("express");
const validateSignup = require("../../middlewares/validateSignup");
const signUp = require("../../controllers/auth/signup");
const validateLogin = require("../../middlewares/validateLogin");
const login = require("../../controllers/auth/login");
const authMiddleware = require("../../middlewares/authMiddleware");
const router = express.Router();


router
  .post("/signup", validateSignup, signUp)
  .post("/login", validateLogin, login)

module.exports = router;
