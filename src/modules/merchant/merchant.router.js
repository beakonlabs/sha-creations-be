const express = require("express");
const router = express.Router();

const merchantController = require("./merchant.controller");
const validateToken = require("../../middlewares/validateToken");

router.post("/", validateToken, merchantController.addMerchant);
router.get("/", validateToken, merchantController.getMerchantList);
router.get("/lookup", validateToken, merchantController.getMerchantLookup);
router.get(
  "/:merchant_id",
  validateToken,
  merchantController.getMerchantDetails
);
router.put("/:merchant_id", validateToken, merchantController.updateMerchant);
router.patch(
  "/changeStatus/:merchant_id",
  validateToken,
  merchantController.changeStatus
);

module.exports = router;
