const deleteProductService = require("../../services/product/deleteProductService");

const deleteProduct = async (req,res) => {
  try {
    const id = req?.params?.id;
    const deleteProduct = await deleteProductService(id);
    res.status(200).json({ message: "product has been deleted successfully", data: deleteProduct })
  } catch (error) {
    if (error.message === "invalid product id") return res.status(400).json({message: error.message})
    res.status(500).json({message: error.message})
  }
}

module.exports = deleteProduct;