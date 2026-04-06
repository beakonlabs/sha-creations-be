const express = require("express");
const router = express.Router();

const returnController = require("./returns.controller");
const validateToken = require("../../middlewares/validateToken");

router.post("/", validateToken, returnController.createReturn);
router.get("/", validateToken, returnController.getReturnList);
router.get("/:return_id", validateToken, returnController.getReturnById);
router.put("/:return_id", validateToken, returnController.updateReturn);
router.patch("/:return_id", validateToken, returnController.cancelReturn);

module.exports = router;
