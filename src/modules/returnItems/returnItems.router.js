const express = require("express");
const router = express.Router();

const returnItemController = require("./returnItems.controller");
const validateToken = require("../../middlewares/validateToken");

router.post("/", validateToken, returnItemController.createReturnItem);
router.put(
  "/:returnItem_id",
  validateToken,
  returnItemController.updateReturnItem
);
router.patch(
  "/:returnItem_id",
  validateToken,
  returnItemController.cancelReturnItem
);

module.exports = router;
