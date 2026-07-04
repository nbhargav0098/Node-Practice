const getProductDetails = require("../../services/product/getProductDetails");

const getOneProduct = async(req,res) => {
  try {
    const id = req.params.id;
    const product = await getProductDetails(id);

    res.status(200).json({"message": "Fetched product details successfully!", data: product})
  } catch (error) {
    if (error.message == "Invalid product id") return res.status(404).json({message: error.message})
    res.status(500).json({message: error.message})
  }
}

module.exports = getOneProduct;