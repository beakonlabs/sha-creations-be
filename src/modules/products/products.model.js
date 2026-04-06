const db = require("../../config/db");

const updateProductDetails = async () => {
  const query = "";
  const values = [];

  await db.query(query, values);
};
const getProductDetails = async (product_id) => {
  const query = "SELECT * FROM products WHERE product_id = $1";
  const values = [product_id];

  const results = await db.query(query, values);
  return results.rows[0];
};

const getProductList = async () => {
  const query = "SELECT * FROM products";

  const results = await db.query(query);
  return results.rows;
};

const getProductLookUp = async () => {
  const query = "SELECT product_id as value, name as label FROM products";

  const response = await db.query(query);
  return response.rows;
};

module.exports = {
  updateProductDetails,
  getProductDetails,
  getProductList,
  getProductLookUp,
};
