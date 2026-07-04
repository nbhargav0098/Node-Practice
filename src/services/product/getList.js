const Product = require("../../models/product");

const getList = async() => {
  const list = await Product.find();
  return list;
}

module.exports = getList;