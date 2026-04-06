const db = require("../../config/db");

const createOrder = async (order_date, merchant_id, user_id) => {
  const query =
    "INSERT INTO user (order_date, merchant_id, updated_by) VALUES ($1, $2, $3)";
  const values = [order_date, merchant_id, user_id];

  return await db.query(query, values);
};

const getOrderList = async () => {
  const query = "SELECT * FROM orders";

  const results = await db.query(query, values);
  return results.rows;
};

const getOrderLookup = async () => {
  const query = "SELECT order_id as data * FROM orders";

  const results = await db.query(query, values);
  return results.rows;
};

const viewOrderDetails = async (order_id) => {
  const query = "SELECT * FROM orders WHERE order_id = $1";
  const values = [order_id];

  const results = await db.query(query, values);
  return results.rows[0];
};

const updateOrder = async (order_id, order_date, merchant_id, user_id) => {
  const query =
    "UPDATE orders SET order_date = $2, merchant_id = $3, updated_by =$4 WHERE order_id = $1";

  const values = [order_id, order_date, merchant_id, user_id];

  return await db.query(query, values);
};

const updateStatus = async (order_id, status, user_id) => {
  const query =
    "UPDATE orders SET status = $2, updated_by =$3 WHERE order_id = $1";
  const values = [order_id, status, user_id];

  return await db.query(query, values);
};

module.exports = {
  createOrder,
  getOrderList,
  viewOrderDetails,
  updateOrder,
  updateStatus,
  getOrderLookup,
};
