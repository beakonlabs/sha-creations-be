const AppError = require("../../utils/AppError");
const productModel = require("./products.model");

const updateProductDetails = async () => {
  try {
  } catch (err) {
    if (err instanceof AppError) {
      throw err;
    }
    throw new AppError("Something went wrong");
  }
};
const getProductDetails = async (product_id) => {
  try {
    const response = await productModel.getProductDetails(product_id);
    return response;
  } catch (err) {
    if (err instanceof AppError) {
      throw err;
    }
    throw new AppError("Something went wrong");
  }
};

const getProductList = async () => {
  try {
    const response = await productModel.getProductList();
    return response;
  } catch (err) {
    if (err instanceof AppError) {
      throw err;
    }
    throw new AppError("Something went wrong");
  }
};

const getProductLookUp = async () => {
  try {
    const response = await productModel.getProductLookUp();
    return response;
  } catch (err) {
    if (err instanceof AppError) {
      throw err;
    }
    throw new AppError("Something went wrong");
  }
};

module.exports = {
  updateProductDetails,
  getProductDetails,
  getProductList,
  getProductLookUp,
};
