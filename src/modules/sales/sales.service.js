const AppError = require("../../utils/AppError");
const salesModel = require("./sales.model");

const createSale = async (order_id, updated_by) => {
  try {
    const response = await salesModel.createSale(order_id, updated_by);
    return response;
  } catch (err) {
    if (err instanceof AppError) {
      throw err;
    }
    throw new AppError();
  }
};

const getSalesList = async () => {
  try {
    const response = await salesModel.getSalesList();
    return response;
  } catch (err) {
    if (err instanceof AppError) {
      throw err;
    }
    throw new AppError();
  }
};

const getSaleById = async (sales_id) => {
  try {
    const response = await salesModel.getSaleById(sales_id);
    return response;
  } catch (err) {
    if (err instanceof AppError) {
      throw err;
    }
    throw new AppError();
  }
};

const updateSales = async (sales_id, order_id, updated_by) => {
  try {
    const response = await salesModel.updateSales(
      sales_id,
      order_id,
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

module.exports = {
  createSale,
  getSalesList,
  getSaleById,
  updateSales,
};
