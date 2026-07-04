const Product = require("../../models/product")

const updateProductDetails =async (details, id) => {
  const obj = await Product.findById(id);
  
  if(!obj) throw new Error("invalid product id");

  return await Product.findByIdAndUpdate(id,details,{runValidators: true, new: true});

}

module.exports = updateProductDetails;