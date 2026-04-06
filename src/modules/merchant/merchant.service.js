const AppError = require("../../utils/AppError");
const merchantModel = require("./merchant.model");

const addMerchant = async (
  merchant_name,
  contact_person_name,
  email,
  mobile_number,
  landline,
  address,
  updated_by
) => {
  try {
    const response = await merchantModel.addMerchant(
      merchant_name,
      contact_person_name,
      email,
      mobile_number,
      landline,
      address,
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

const getMerchantList = async () => {
  try {
    const response = await merchantModel.getMerchantList();
    return response;
  } catch (err) {
    console.log("alksksadjkalsjdlk", err);
    if (err instanceof AppError) {
      throw err;
    }
    throw new AppError();
  }
};

const getMerchantDetails = async (merchant_id) => {
  try {
    const response = await merchantModel.getMerchantDetails(merchant_id);
    return response;
  } catch (err) {
    if (err instanceof AppError) {
      throw err;
    }
    throw new AppError();
  }
};

const updateMerchant = async (
  merchant_id,
  merchant_name,
  contact_person_name,
  email,
  mobile_number,
  landline,
  address,
  updated_by
) => {
  try {
    const response = await merchantModel.updateMerchant(
      merchant_id,
      merchant_name,
      contact_person_name,
      email,
      mobile_number,
      landline,
      address,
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

const changeStatus = async (merchant_id, user_id, status) => {
  try {
    const response = await merchantModel.changeStatus(
      merchant_id,
      user_id,
      status
    );
    return response;
  } catch (err) {
    if (err instanceof AppError) {
      throw err;
    }
    throw new AppError();
  }
};

const getMerchantLookup = async () => {
  try {
    const response = await merchantModel.getMerchantLookup();
    return response;
  } catch (err) {
    if (err instanceof AppError) {
      throw err;
    }
    throw new AppError("Something went wrong");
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
