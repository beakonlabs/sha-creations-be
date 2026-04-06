const express = require("express");
const router = express.Router();

const orderController = require("./orders.controller");
const validateToken = require("../../middlewares/validateToken");

router.post("/", validateToken, orderController.createOrder);
router.get("/", validateToken, orderController.getOrderList);
router.get("/lookup", validateToken, orderController.getOrderLookup);
router.get("/:order_id", validateToken, orderController.viewOrderDetails);
router.put("/:order_id", validateToken, orderController.updateOrder);
router.patch("/:order_id", validateToken, orderController.updateStatus);

module.exports = router;
