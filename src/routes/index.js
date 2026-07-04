const express = require("express");

const Router = express.Router();

Router
  .use("/auth", require("./auth/index"))
  .use("/user", require("./user/index"))
  .use("/products",require("./product/index"))

module.exports = Router;