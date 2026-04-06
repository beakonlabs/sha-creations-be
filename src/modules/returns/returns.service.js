const AppError = require("../../utils/AppError");
const returnItemService = require("../returnItems/returnItems.service");
const returnModel = require("./returns.model");

const createReturn = async (merchant_id, return_items, updated_by) => {
  try {
    await returnModel.createReturn(merchant_id, updated_by);

    for (const item of return_items) {
      const { product_id, quantity, return_price, updated_by } = item;
      await returnItemService.createReturnItem(
        product_id,
        quantity,
        return_price,
        updated_by
      );
    }
    return;
  } catch (err) {
    if (err instanceof AppError) {
      throw err;
    }
    throw new AppError();
  }
};

const getReturnList = async () => {
  try {
    const response = await returnModel.getReturnList();
    return response;
  } catch (err) {
    if (err instanceof AppError) {
      throw err;
    }
    throw new AppError();
  }
};

const getReturnById = async (return_id) => {
  try {
    const response = await returnModel.getReturnById(return_id);
    return response;
  } catch (err) {
    if (err instanceof AppError) {
      throw err;
    }
    throw new AppError();
  }
};

const updateReturn = async (return_id, merchant_id, updated_by) => {
  try {
    const response = await returnModel.updateReturn(
      return_id,
      merchant_id,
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

const cancelReturn = async (return_id) => {
  try {
    const response = await returnModel.cancelReturn(return_id);
    return response;
  } catch (err) {
    if (err instanceof AppError) {
      throw err;
    }
    throw new AppError();
  }
};

module.exports = {
  createReturn,
  getReturnList,
  getReturnById,
  updateReturn,
  cancelReturn,
};
