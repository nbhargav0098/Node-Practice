const updateProductDetails = require("../../services/product/updateProductDetails");

const allowedFields = ["title", "description", "price", "category", "stock", "image"];

const updateProduct = async(req,res) => {
  try {
    const id = req?.params?.id;
    const {title, description, price, category, stock, image} = req.body;
    const updates = Object.keys(req.body);

    const isValid = updates.every((update)=> allowedFields.includes(update));
    if(!isValid) return res.status(400).json({message: "invalid fields"});
    if(updates.length === 0) return res.status(400).json({message: "No data is provided to update"})
    
    const updatedProduct = await updateProductDetails({ title, description, price, category, stock, image }, id);

    res.status(200).json({message: "successfully updated product", data: updatedProduct})
    
  } catch (error) {
    if (error.message === 'invalid product id') return res.status(400).json({message: error.message})
    res.status(500).json({message: error.message})
  }
}

module.exports = updateProduct;