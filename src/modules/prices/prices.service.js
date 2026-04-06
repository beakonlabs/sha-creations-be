const AppError = require("../../utils/AppError");
const userManangementModel = require("./prices.model");

const addNewPriceItem = async (product_id, selling_price, updated_by) => {
  try {
    const response = await userManangementModel.addNewPriceItem(
      product_id,
      selling_price,
      updated_by
    );
    return response;
  } catch (err) {
    console.log("asjhdjkashdkjsahdjk", err);
    if (err instanceof AppError) {
      throw err;
    }
    throw new AppError();
  }
};

const getPriceList = async () => {
  try {
    const response = await userManangementModel.getPriceList();
    return response;
  } catch (err) {
    if (err instanceof AppError) {
      throw err;
    }
    throw new AppError();
  }
};

const viewPriceDetails = async (price_id) => {
  try {
    const response = await userManangementModel.viewPriceDetails(price_id);
    return response;
  } catch (err) {
    if (err instanceof AppError) {
      throw err;
    }
    throw new AppError();
  }
};

const updatePrice = async (price_id, product_id, selling_price, updated_by) => {
  try {
    const response = await userManangementModel.updatePrice(
      price_id,
      product_id,
      selling_price,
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

const deletePriceItem = async (price_id) => {
  try {
    const response = await userManangementModel.deletePriceItem(price_id);
    return response;
  } catch (err) {
    if (err instanceof AppError) {
      throw err;
    }
    throw new AppError();
  }
};

module.exports = {
  addNewPriceItem,
  getPriceList,
  viewPriceDetails,
  updatePrice,
  deletePriceItem,
};
