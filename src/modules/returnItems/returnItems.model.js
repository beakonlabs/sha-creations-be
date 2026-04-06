const db = require("../../config/db");

const createReturnItem = async (
  product_id,
  quantity,
  return_price,
  updated_by
) => {
  const query =
    "INSERT INTO return_items ( product_id, quantity, return_price, updated_by) VALUES ($1, $2, $3, $4)";
  const values = [product_id, quantity, return_price, updated_by];

  return await db.query(query, values);
};

const getReturnItemList = async (return_id) => {
  const query = "SELECT * FROM return_items WHERE return_id = $1";
  const values = [return_id];

  const results = await db.query(query, values);
  return results.rows;
};

const updateReturnItem = async (
  returnItem_id,
  product_id,
  quantity,
  return_price,
  updated_by
) => {
  const query =
    "UPDATE return_items SET product_id = $2, quantity = $3, return_price =$4, updated_by =$5 WHERE returnItem_id = $1";

  const values = [
    returnItem_id,
    product_id,
    quantity,
    return_price,
    updated_by,
  ];

  return await db.query(query, values);
};

const cancelReturnItem = async (returnItem_id, user_id) => {
  const query = "DELETE return_items WHERE returnItem_id = $1";
  const values = [returnItem_id, user_id];

  return await db.query(query, values);
};

module.exports = {
  createReturnItem,
  getReturnItemList,
  updateReturnItem,
  cancelReturnItem,
};
