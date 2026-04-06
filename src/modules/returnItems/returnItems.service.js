const AppError = require("../../utils/AppError");
const returnItemModel = require("./returnItems.model");

const createReturnItem = async (
  product_id,
  quantity,
  return_price,
  updated_by
) => {
  try {
    const response = await returnItemModel.createReturnItem(
      product_id,
      quantity,
      return_price,
      updated_by
    );
    return response;
  } catch (err) {
    if (err instanceof AppError) {
      throw err;
    }
    throw new AppError();
  }
};

const getReturnItemList = async (return_id) => {
  try {
    const response = await returnItemModel.getReturnItemList(return_id);
    return response;
  } catch (err) {
    if (err instanceof AppError) {
      throw err;
    }
    throw new AppError();
  }
};

const updateReturnItem = async (
  returnItem_id,
  product_id,
  quantity,
  return_price,
  updated_by
) => {
  try {
    const response = await returnItemModel.updateReturnItem(
      returnItem_id,
      product_id,
      quantity,
      return_price,
      updated_by
    );
    return response;
  } catch (err) {
    if (err instanceof AppError) {
      throw err;
    }
    throw new AppError();
  }
};

const cancelReturnItem = async (returnItem_id, user_id) => {
  try {
    const response = await returnItemModel.cancelReturnItem(returnItem_id, user_id);
    return response;
  } catch (err) {
    if (err instanceof AppError) {
      throw err;
    }
    throw new AppError();
  }
};

module.exports = {
  createReturnItem,
  getReturnItemList,
  updateReturnItem,
  cancelReturnItem,
};
