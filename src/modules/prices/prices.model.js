const db = require("../../config/db");

const addNewPriceItem = async (product_id, selling_price, updated_by) => {
  const query =
    "INSERT INTO prices (product_id, selling_price, updated_by) VALUES ($1, $2, $3)";
  const values = [product_id, selling_price, updated_by];

  return await db.query(query, values);
};

const getPriceList = async () => {
  const query = "SELECT * FROM prices";

  const results = await db.query(query);
  return results.rows;
};

const viewPriceDetails = async (price_id) => {
  const query = "SELECT * FROM prices WHERE price_id = $1";
  const values = [price_id];

  const results = await db.query(query, values);
  return results.rows[0];
};

const updatePrice = async (price_id, product_id, selling_price, updated_by) => {
  const query =
    "UPDATE prcies SET product_id = $2, selling_price = $3 updated_by = $4 WHERE price_id = $1";
  const values = [price_id, product_id, selling_price, updated_by];

  return await db.query(query, values);
};

const deletePriceItem = async (price_id) => {
  const query = "DELETE prices WHERE price_id = $1";
  const values = [price_id];

  return await db.query(query, values);
};

module.exports = {
  addNewPriceItem,
  getPriceList,
  viewPriceDetails,
  updatePrice,
  deletePriceItem,
};
