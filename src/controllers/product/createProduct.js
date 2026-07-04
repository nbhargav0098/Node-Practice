const createNewProduct = require("../../services/product/createNewProduct");

const createProduct = async (req,res) =>{
  try {
    const {title,description,price,category,stock,image} = req.body;
    if (!title || !description || price === undefined || !category || stock === undefined) return res.status(400).json({ message: "title, description, price, category and stock are required"})

    const productData = {
      title,
      description,
      price,
      category,
      stock,
      image
    }

    const product = await createNewProduct(productData);
    res.status(201).json({message: "Product has been created", data: product})
  } catch (error) {
    res.status(500).json({message: error.message})
  }
}

module.exports = createProduct;