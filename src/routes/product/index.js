const express = require("express");
const authMiddleware = require("../../middlewares/authMiddleware");
const allowRoles = require("../../middlewares/allowRoles");
const createProduct = require("../../controllers/product/createProduct");
const getAllProducts = require("../../controllers/product/getAllProducts");
const getOneProduct = require("../../controllers/product/getOneProduct");
const updateProduct = require("../../controllers/product/updateProduct");
const deleteProduct = require("../../controllers/product/deleteProduct");


const router = express.Router();

router.post("/",authMiddleware,allowRoles,createProduct);
router.get("/",getAllProducts);
router.get("/:id",getOneProduct);
router.patch("/:id",authMiddleware,allowRoles,updateProduct);
router.delete("/:id",authMiddleware,allowRoles, deleteProduct);


module.exports = router;