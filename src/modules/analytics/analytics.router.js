const express = require("express");
const router = express.Router();

const analyticsController = require("./analytics.controller");
const validateToken = require("../../middlewares/validateToken");

router.post("/", validateToken, analyticsController.addUser);
router.get("/", validateToken, analyticsController.getUserList);
router.get(
  "/:user_id",
  validateToken,
  analyticsController.viewUserDetails
);
router.put("/:user_id", validateToken, analyticsController.updateUser);

module.exports = router;
