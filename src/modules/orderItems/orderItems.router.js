const express = require("express");
const router = express.Router();

const orderItemController = require("./orderItems.controller");
const validateToken = require("../../middlewares/validateToken");

router.post("/", validateToken, orderItemController.createOrderItem);
router.get("/:order_id", validateToken, orderItemController.getOrderItemList);
router.put("/:orderItem_id", validateToken, orderItemController.updateOrderItem);
router.patch("/:orderItem_id", validateToken, orderItemController.cancelOrderItem);

module.exports = router;
