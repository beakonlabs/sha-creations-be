const responseHandler = require("../../utils/ResponseHandler");
const priceService = require("./prices.service");

const addNewPriceItem = async (req, res, next) => {
  try {
    const { product_id, selling_price } = req.body;
    const { user_id } = req;
    await priceService.addNewPriceItem(product_id, selling_price, user_id);
    responseHandler(res, {}, "success", 201);
  } catch (err) {
    next(err);
  }
};

const getPriceList = async (req, res, next) => {
  try {
    const response = await priceService.getPriceList();
    responseHandler(res, response, "success", 200);
  } catch (err) {
    next(err);
  }
};

const viewPriceDetails = async (req, res, next) => {
  try {
    const { price_id } = req.params;
    const response = await priceService.viewPriceDetails(price_id);
    responseHandler(res, response, "success", 200);
  } catch (err) {
    next(err);
  }
};

const updatePrice = async (req, res, next) => {
  try {
    const { price_id } = req.params;
    const { user_id } = req;
    const { product_id, selling_price } = req.body;
    await priceService.updatePrice(
      price_id,
      product_id,
      selling_price,
      user_id
    );
    responseHandler(res, "success", 200);
  } catch (err) {
    next(err);
  }
};

const deletePriceItem = async (req, res, next) => {
  try {
    const { price_id } = req.params;
    await priceService.deletePriceItem(price_id);
    responseHandler(res, {}, "success", 200);
  } catch (err) {
    next(err);
  }
};

module.exports = {
  addNewPriceItem,
  getPriceList,
  viewPriceDetails,
  updatePrice,
  deletePriceItem,
};
