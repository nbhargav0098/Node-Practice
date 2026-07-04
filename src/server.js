require("dotenv").config();
const app = require("./app");
const connectDB = require("./config/db");

connectDB().then(()=>{
  app.listen(9000, () => {
    console.log("listening to port 9000!")
  })
}).catch((error)=>{
  console.error("DB connection failed:", error.message)
});

module.exports = app;
