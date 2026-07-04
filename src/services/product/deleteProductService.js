const Product = require("../../models/product");

const deleteProductService = async (id) => {
  const obj = await Product.findById(id);
  if(!obj) throw new Error("invalid product id");

  return await Product.deleteOne({"_id": id});
}

module.exports = deleteProductService;