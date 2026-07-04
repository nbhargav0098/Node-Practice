const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  title: {
    type: String,
    trim: true,
    required: true,
    maxLength: 50
  },
  description: {
    type: String,
    trim: true,
    required: true,
    maxLength: 100,
  },
  price: {
    type: Number,
    required: true,
    min: 0,
    default: 0
  },
  category: {
    type: String,
    required: true,
    trim: true
  },
  stock: {
    type: Number,
    required: true,
    min: 0,
    default: 0
  },
  image: {
    type: String,
    trim: true,
  }
},{
  timestamps: true
});

const Product = mongoose.model("Product",productSchema);

module.exports = Product;