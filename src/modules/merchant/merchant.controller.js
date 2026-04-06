const responseHandler = require("../../utils/ResponseHandler");
const merchantService = require("./merchant.service");

const addMerchant = async (req, res, next) => {
  try {
    const {
      merchant_name,
      contact_person_name,
      email,
      mobile_number,
      landline,
      address,
    } = req.body;
    const { user_id } = req;

    await merchantService.addMerchant(
      merchant_name,
      contact_person_name,
      email,
      mobile_number,
      landline,
      address,
      user_id
    );
    responseHandler(res, {}, "success", 201);
  } catch (err) {
    next(err);
  }
};

const getMerchantList = async (req, res, next) => {
  try {
    const response = await merchantService.getMerchantList();
    responseHandler(res, response, "success", 200);
  } catch (err) {
    next(err);
  }
};

const getMerchantDetails = async (req, res, next) => {
  try {
    const { merchant_id } = req.params;
    const response = await merchantService.getMerchantDetails(merchant_id);
    responseHandler(res, response, "success", 200);
  } catch (err) {
    next(err);
  }
};

const getMerchantLookup = async (req, res, next) => {
  try {
    const response = await merchantService.getMerchantLookup();
    responseHandler(res, response, "success", 200);
  } catch (err) {
    next(err);
  }
};

const updateMerchant = async (req, res, next) => {
  try {
    const { merchant_id } = req.params;
    const {
      merchant_name,
      contact_person_name,
      email,
      mobile_number,
      landline,
      address,
    } = req.body;
    const { user_id } = req;

    await merchantService.updateMerchant(
      merchant_id,
      merchant_name,
      contact_person_name,
      email,
      mobile_number,
      landline,
      address,
      user_id
    );
    responseHandler(res, {}, "success", 200);
  } catch (err) {
    next(err);
  }
};

const changeStatus = async (req, res, next) => {
  try {
    const { merchant_id } = req.params;
    const { status } = req.body;
    const { user_id } = req;

    await merchantService.changeStatus(merchant_id, user_id, status);
    responseHandler(res, {}, "success", 200);
  } catch (err) {
    next(err);
  }
};

module.exports = {
  addMerchant,
  getMerchantList,
  getMerchantDetails,
  updateMerchant,
  changeStatus,
  getMerchantLookup,
};
