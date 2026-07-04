const Product = require("../../models/product")

const getProductDetails = async(id) => {
  const isProductValid = await Product.findOne({"_id":id})
  if (!isProductValid) throw new Error("Invalid product id");
  return isProductValid
}

module.exports = getProductDetails;