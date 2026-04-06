const db = require("../../config/db");

const createOrderItem = async (
  order_id,
  product_id,
  quantity,
  selling_price,
  discount
) => {
  const query =
    "INSERT INTO order_items (order_id, product_id, quantity, selling_price, discount) VALUES ($1, $2, $3, $4, $5)";
  const values = [order_id, product_id, quantity, selling_price, discount];

  return await db.query(query, values);
};

const getOrderItemList = async (order_id) => {
  const query = "SELECT * FROM order_items WHERE order_id";

  const results = await db.query(query, values);
  return results.rows;
};

const updateOrderItem = async (
  orderItem_id,
  order_id,
  product_id,
  quantity,
  selling_price,
  discount,
  user_id
) => {
  const query =
    "UPDATE order_items SET order_id = $2, product_id = $3, quantity =$4, selling_price =$5, discount =$6 WHERE orderItem_id = $1";

  const values = [
    orderItem_id,
    order_id,
    product_id,
    quantity,
    selling_price,
    discount,
    user_id,
  ];

  return await db.query(query, values);
};

const cancelOrderItem = async (orderItem_id, user_id) => {
  const query = "DELETE order_items WHERE orderItem_id = $1";
  const values = [orderItem_id, user_id];

  return await db.query(query, values);
};

module.exports = {
  createOrderItem,
  getOrderItemList,
  updateOrderItem,
  cancelOrderItem,
};
