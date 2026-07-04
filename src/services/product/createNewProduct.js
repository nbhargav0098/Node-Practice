const Product = require("../../models/product");

const createNewProduct = async (productDetails) => {
  const product = await Product.create(productDetails);

  return product;
}

module.exports = createNewProduct;