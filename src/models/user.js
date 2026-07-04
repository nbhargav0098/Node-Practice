const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: {
    // unique: true,
    type: String,
    required: true,
    trim: true
  },
  email: {
    unique: true,
    type: String,
    required: true,
    trim: true
  },
  password: {
    type: String,
    required: [true, "Password is required"],
    minLength: [8,"Password must be atleast of 8 characters"],
    select: false
  },
  phone: {
    type: String,
    required: [true, "Phone number is required"],
    trim: true,
  },
  role:{
    type: String,
    trim: true,
    default: "user",
    enum: [
      "user",
      "admin",
      "superAdmin"
    ]

  }
},{
  timestamps: true
})

const User = mongoose.model("User",userSchema);

module.exports = User;