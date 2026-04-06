const responseHandler = require("../../utils/ResponseHandler");
const orderService = require("./orders.service");

const createOrder = async (req, res, next) => {
  try {
    const { order_date, merchant_id, order_items } = req.body;
    const { user_id } = req;
    await orderService.createOrder(
      order_date,
      merchant_id,
      order_items,
      user_id
    );
    responseHandler(res, {}, "sucess", 201);
  } catch (err) {
    next(err);
  }
};

const getOrderList = async (req, res, next) => {
  try {
    const response = await orderService.getOrderList();
    responseHandler(res, response, "success", 200);
  } catch (err) {
    next(err);
  }
};

const getOrderLookup = async (req, res, next) => {
  try {
    const response = await orderService.getOrderLookup();
    responseHandler(res, response, "success", 200);
  } catch (err) {
    next(err);
  }
};

const viewOrderDetails = async (req, res, next) => {
  try {
    const { order_id } = req.params;
    const response = await orderService.viewOrderDetails(order_id);
    responseHandler(res, response, "success", 200);
  } catch (err) {
    next(err);
  }
};

const updateOrder = async (req, res, next) => {
  try {
    const { order_id } = req.params;
    const { order_date, merchant_id } = req.body;
    const { user_id } = req.query;

    await orderService.updateOrder(order_id, order_date, merchant_id, user_id);
    responseHandler(res, {}, "success", 200);
  } catch (err) {
    next(err);
  }
};

const updateStatus = async (req, res, next) => {
  try {
    const { order_id } = req.params;
    const { status } = req.query;
    const { user_id } = req.query;

    await orderService.updateStatus(order_id, status, user_id);
    responseHandler(res, {}, "success", 200);
  } catch (err) {
    next(err);
  }
};

module.exports = {
  createOrder,
  getOrderList,
  viewOrderDetails,
  updateOrder,
  updateStatus,
  getOrderLookup,
};
