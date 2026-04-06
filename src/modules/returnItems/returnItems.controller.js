const responseHandler = require("../../utils/ResponseHandler");
const returnItemService = require("./returnItems.service");

const createReturnItem = async (req, res, next) => {
  try {
    const { product_id, quantity, return_price } = req.body;
    const { user_id } = req;
    await returnItemService.createReturnItem(
      product_id,
      quantity,
      return_price,
      user_id
    );
    responseHandler(res, {}, "sucess", 201);
  } catch (err) {
    next(err);
  }
};

const getReturnItemList = async (req, res, next) => {
  try {
    const { return_id } = req.params;
    const response = await returnItemService.getReturnItemList(return_id);
    responseHandler(res, response, "success", 200);
  } catch (err) {
    next(err);
  }
};

const updateReturnItem = async (req, res, next) => {
  try {
    const { returnItem_id } = req.params;
    const { product_id, quantity, return_price } = req.body;
    const { user_id } = req.query;

    await returnItemService.updateReturnItem(
      returnItem_id,
      product_id,
      quantity,
      return_price,
      user_id
    );
    responseHandler(res, {}, "success", 200);
  } catch (err) {
    next(err);
  }
};

const cancelReturnItem = async (req, res, next) => {
  try {
    const { returnItem_id } = req.params;
    const { user_id } = req.query;

    await returnItemService.cancelReturnItem(returnItem_id, user_id);
    responseHandler(res, {}, "success", 200);
  } catch (err) {
    next(err);
  }
};

module.exports = {
  createReturnItem,
  getReturnItemList,
  updateReturnItem,
  cancelReturnItem,
};
