const responseHandler = require("../../utils/ResponseHandler");
const salesService = require("./sales.service");

const createSale = async (req, res, next) => {
  try {
    const { order_id } = req.body;
    const { user_id } = req;
    await salesService.createSale(order_id, user_id);
    responseHandler(res, {}, "success", 200);
  } catch (err) {
    next(err);
  }
};

const getSalesList = async (req, res, next) => {
  try {
    const {} = req.body;
    const response = await salesService.getSalesList();
    responseHandler(res, response, "success", 200);
  } catch (err) {
    next(err);
  }
};

const getSaleById = async (req, res, next) => {
  try {
    const { sales_id } = req.params;
    const response = await salesService.getSaleById(sales_id);
    responseHandler(res, response, "success", 200);
  } catch (err) {
    next(err);
  }
};

const updateSales = async (req, res, next) => {
  try {
    const { sales_id } = req.params;
    const { order_id } = req.body;
    const { user_id } = req;
    await salesService.updateSales(sales_id, order_id, user_id);
    responseHandler(res, {}, "success", 200);
  } catch (err) {
    next(err);
  }
};

module.exports = {
  createSale,
  getSalesList,
  getSaleById,
  updateSales,
};
