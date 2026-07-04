const getList = require("../../services/product/getList");

const getAllProducts = async (req,res) => {
  try {
    const products = await getList();
    res.status(200).json({message: "successfully fetched results",data: products})
  } catch (error) {
    res.status(500).json({message: error.message})
  }
}

module.exports = getAllProducts;