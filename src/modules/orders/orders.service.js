const AppError = require("../../utils/AppError");
const orderItemModel = require("../orderItems/orderItems.model");
const orderModel = require("./orders.model");

const createOrder = async (order_date, merchant_id, order_items, user_id) => {
  try {
    await orderModel.createOrder(order_date, merchant_id, user_id);

    for (const item of order_items) {
      await orderItemModel.createOrderItem(
        (order_id = 123123),
        item.product_id,
        item.quantity,
        item.selling_price,
        item.discount
      );
    }
  } catch (err) {
    if (err instanceof AppError) {
      throw err;
    }
    throw new AppError();
  }
};

const getOrderList = async () => {
  try {
    const response = await orderModel.getOrderList();
    return response;
  } catch (err) {
    if (err instanceof AppError) {
      throw err;
    }
    throw new AppError();
  }
};

const getOrderLookup = async () => {
  try {
    const response = await orderModel.getOrderLookup();
    return response;
  } catch (err) {
    if (err instanceof AppError) {
      throw err;
    }
    throw new AppError();
  }
};

const viewOrderDetails = async (order_id) => {
  try {
    const response = await orderModel.viewOrderDetails(order_id);
    return response;
  } catch (err) {
    if (err instanceof AppError) {
      throw err;
    }
    throw new AppError();
  }
};

const updateOrder = async (order_id, order_date, merchant_id, user_id) => {
  try {
    const response = await orderModel.updateOrder(
      order_id,
      order_date,
      merchant_id,
      user_id
    );
    return response;
  } catch (err) {
    if (err instanceof AppError) {
      throw err;
    }
    throw new AppError();
  }
};

const updateStatus = async (order_id, status, user_id) => {
  try {
    const response = await orderModel.updateStatus(order_id, status, user_id);
    return response;
  } catch (err) {
    if (err instanceof AppError) {
      throw err;
    }
    throw new AppError();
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
