const responseHandler = require("../../utils/ResponseHandler");
const orderItemService = require("./orderItems.service");

const createOrderItem = async (req, res, next) => {
  try {
    const { order_id, product_id, quantity, selling_price, discount } =
      req.body;
    const { user_id } = req;
    await orderItemService.createOrderItem(
      order_id,
      product_id,
      quantity,
      selling_price,
      discount,
      user_id
    );
    responseHandler(res, {}, "sucess", 201);
  } catch (err) {
    next(err);
  }
};

const getOrderItemList = async (req, res, next) => {
  try {
    const { order_id } = req.params;
    const response = await orderItemService.getOrderItemList(order_id);
    responseHandler(res, response, "success", 200);
  } catch (err) {
    next(err);
  }
};

const updateOrderItem = async (req, res, next) => {
  try {
    const { orderItem_id } = req.params;
    const { order_id, product_id, quantity, selling_price, discount } =
      req.body;
    const { user_id } = req.query;

    await orderItemService.updateOrderItem(
      orderItem_id,
      order_id,
      product_id,
      quantity,
      selling_price,
      discount,
      user_id
    );
    responseHandler(res, {}, "success", 200);
  } catch (err) {
    next(err);
  }
};

const cancelOrderItem = async (req, res, next) => {
  try {
    const { orderItem_id } = req.params;
    const { user_id } = req.query;

    await orderItemService.cancelOrderItem(orderItem_id, user_id);
    responseHandler(res, {}, "success", 200);
  } catch (err) {
    next(err);
  }
};

module.exports = {
  createOrderItem,
  getOrderItemList,
  updateOrderItem,
  cancelOrderItem,
};
