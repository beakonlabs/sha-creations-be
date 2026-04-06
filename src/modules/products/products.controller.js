const responseHandler = require("../../utils/ResponseHandler");
const productService = require("./products.service");

const updateProductDetails = async (req, res, next) => {
  try {
  } catch (err) {
    next(err);
  }
};

const getProductDetails = async (req, res, next) => {
  const { product_id } = req.params;

  try {
    const response = await productService.getProductDetails(product_id);
    responseHandler(res, response, "Success", 200);
  } catch (err) {
    next(err);
  }
};

const getProductList = async (req, res, next) => {
  try {
    const response = await productService.getProductList();
    responseHandler(
      res,
      (data = response),
      (message = "Success"),
      (status = 200)
    );
  } catch (err) {
    next(err);
  }
};

const getProductLookUp = async (req, res, next) => {
  try {
    const response = await productService.getProductLookUp();
    responseHandler(res, response, "success", 200);
  } catch (err) {
    next(err);
  }
};

module.exports = {
  updateProductDetails,
  getProductDetails,
  getProductList,
  getProductLookUp,
};
