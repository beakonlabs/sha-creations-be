const express = require("express");
const router = express.Router();

const salesController = require("./sales.controller");
const validateToken = require("../../middlewares/validateToken");

router.post("/", validateToken, salesController.createSale);
router.get("/", validateToken, salesController.getSalesList);
router.get("/:sales_id", validateToken, salesController.getSaleById);
router.put("/:sales_id", validateToken, salesController.updateSales);

module.exports = router;
