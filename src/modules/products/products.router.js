const express = require("express");
const router = express.Router();

const productController = require("./products.controller");
const validateToken = require("../../middlewares/validateToken");

router.put(
  "/:product_id",
  validateToken,
  productController.updateProductDetails
);
router.get("/lookup", validateToken, productController.getProductLookUp);
router.get("/:product_id", validateToken, productController.getProductDetails);
router.get("/", validateToken, productController.getProductList);

module.exports = router;
