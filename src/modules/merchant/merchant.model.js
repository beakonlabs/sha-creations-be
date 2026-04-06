const db = require("../../config/db");

const addMerchant = async (
  merchant_name,
  contact_person_name,
  email,
  mobile_number,
  landline,
  address,
  updated_by
) => {
  const query =
    "INSERT INTO merchants (merchant_name, contact_person_name, email, mobile_number, landline, address, updated_by) VALUES ($1, $2, $3, $4, $5, $6, $7)";
  const values = [
    merchant_name,
    contact_person_name,
    email,
    mobile_number,
    landline,
    address,
    updated_by,
  ];

  return await db.query(query, values);
};

const getMerchantList = async () => {
  const query = `
    SELECT
      m.merchant_id,
      m.company_name,
      m.contact_person_name,
      m.email,
      m.mobile_number,
      m.landline,
      m.address,
      m.status,
      m.created_at,
      m.updated_at,
      CONCAT(u.first_name, ' ', u.last_name) AS updated_by
    FROM merchants m
    LEFT JOIN users u ON m.updated_by = u.user_id
  `;

  const results = await db.query(query);
  return results.rows;
};

const getMerchantDetails = async (merchant_id) => {
  const query = "SELECT * FROM merchants WHERE merchant_id = $1";
  const values = [merchant_id];

  const results = await db.query(query, values);
  return results.rows[0];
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
  const query =
    "UPDATE merchants SET merchant_name = $2, contact_person_name = $3, email = $4, mobile_number = $5, landline = $6, address = $7, updated_by = $8  WHERE merchant_id = $1";
  const values = [
    merchant_id,
    merchant_name,
    contact_person_name,
    email,
    mobile_number,
    landline,
    address,
    updated_by,
  ];

  return await db.query(query, values);
};

const changeStatus = async (merchant_id, user_id, status) => {
  const query =
    "UPDATE merchants SET status = $3, updated_by = $2 WHERE merchant_id = $1";
  const values = [merchant_id, user_id, status];

  return await db.query(query, values);
};

const getMerchantLookup = async () => {
  const query =
    "SELECT merchant_id as data, merchant_name as label FROM merchants";

  const response = await db.query(query);
  return response.rows;
};

module.exports = {
  addMerchant,
  getMerchantList,
  getMerchantDetails,
  updateMerchant,
  changeStatus,
  getMerchantLookup,
};
