const express = require("express");
const app = express();

app.use(express.json());
const cookieParser = require("cookie-parser");
app.use(cookieParser());

app.use("/",require("./routes/index"))

module.exports = app;
