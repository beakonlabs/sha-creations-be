const express = require("express");
const router = express.Router();

const priceController = require("./prices.controller");
const validateToken = require("../../middlewares/validateToken");

router.post("/", validateToken, priceController.addNewPriceItem);
router.get("/", validateToken, priceController.getPriceList);
router.get("/:price_id", validateToken, priceController.viewPriceDetails);
router.put("/:price_id", validateToken, priceController.updatePrice);
router.patch("/:price_id", validateToken, priceController.deletePriceItem);

module.exports = router;
