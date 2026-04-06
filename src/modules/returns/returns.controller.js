const responseHandler = require("../../utils/ResponseHandler");
const returnService = require("./returns.service");

const createReturn = async (req, res, next) => {
  try {
    const { merchant_id, return_items } = req.body;
    const { user_id } = req;
    await returnService.createReturn(merchant_id, return_items, user_id);
    responseHandler(res, {}, "success", 201);
  } catch (err) {
    next(err);
  }
};

const getReturnList = async (req, res, next) => {
  try {
    const response = await returnService.getReturnList();
    responseHandler(res, response, "success", 200);
  } catch (err) {
    next(err);
  }
};

const getReturnById = async (req, res, next) => {
  try {
    const { return_id } = req.params;
    const response = await returnService.getReturnById(return_id);
    responseHandler(res, response, "success", 200);
  } catch (err) {
    next(err);
  }
};

const updateReturn = async (req, res, next) => {
  try {
    const { return_id } = req.params;
    const { merchant_id } = req.body;
    const { user_id } = req.query;

    await returnService.updateReturn(return_id, merchant_id, user_id);
    responseHandler(res, {}, "success", 200);
  } catch (err) {
    next(err);
  }
};

const cancelReturn = async (req, res, next) => {
  try {
    const { return_id } = req.params;
    const { user_id } = req.query;

    await returnService.cancelReturn(return_id);
    responseHandler(res, {}, "success", 200);
  } catch (err) {
    next(err);
  }
};

module.exports = {
  createReturn,
  getReturnList,
  getReturnById,
  updateReturn,
  cancelReturn,
};
