const db = require("../../config/db");

const createSale = async (order_id, updated_by) => {
  const query = "INSERT INTO sales ( order_id, updated_by ) VALUES ($1, $2)";
  const values = [order_id, updated_by];

  return await db.query(query, values);
};

const getSalesList = async () => {
  const query = "SELECT * FROM sales";
  const values = [];

  const results = await db.query(query, values);
  return results.rows;
};

const getSaleById = async (sales_id) => {
  const query = "SELECT * FROM sales WHERE sales_id = $1";
  const values = [sales_id];

  const results = await db.query(query, values);
  return results.rows[0];
};

const updateSales = async (sales_id, order_id, user_id) => {
  const query =
    "UPDATE sales SET order_id = $2, updated_by = $3 WHERE sales_id = $1";
  const values = [sales_id, order_id, user_id];

  return await db.query(query, values);
};

module.exports = {
  createSale,
  getSalesList,
  getSaleById,
  updateSales,
};
