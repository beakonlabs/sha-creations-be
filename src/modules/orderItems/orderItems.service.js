const AppError = require("../../utils/AppError");
const orderModel = require("./orderItems.model");

const createOrderItem = async (
  order_id,
  product_id,
  quantity,
  selling_price,
  discount,
  user_id
) => {
  try {
    const response = await orderModel.createOrderItem(
      order_id,
      product_id,
      quantity,
      selling_price,
      discount,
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

const getOrderItemList = async (order_id) => {
  try {
    const response = await orderModel.getOrderItemList(order_id);
    return response;
  } catch (err) {
    if (err instanceof AppError) {
      throw err;
    }
    throw new AppError();
  }
};

const updateOrderItem = async (
  orderItem_id,
  order_id,
  product_id,
  quantity,
  selling_price,
  discount,
  user_id
) => {
  try {
    const response = await orderModel.updateOrderItem(
      orderItem_id,
      order_id,
      product_id,
      quantity,
      selling_price,
      discount,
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

const cancelOrderItem = async (orderItem_id, user_id) => {
  try {
    const response = await orderModel.cancelOrderItem(orderItem_id, user_id);
    return response;
  } catch (err) {
    if (err instanceof AppError) {
      throw err;
    }
    throw new AppError();
  }
};

module.exports = {
  createOrderItem,
  getOrderItemList,
  updateOrderItem,
  cancelOrderItem,
};
