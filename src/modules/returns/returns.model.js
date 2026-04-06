const db = require("../../config/db");

const createReturn = async (merchant_id, updated_by) => {
  const query = "INSERT INTO returns (merchant_id, updated_by) VALUES ($1, $2)";
  const values = [merchant_id, updated_by];

  return await db.query(query, values);
};

const getReturnList = async () => {
  const query = "SELECT * FROM returns";

  const results = await db.query(query, values);
  return results.rows;
};

const getReturnById = async (return_id) => {
  const query = "SELECT * FROM returns WHERE return_id = $1";
  const values = [return_id];

  const results = await db.query(query, values);
  return results.rows[0];
};

const updateReturn = async (return_id, merchant_id, updated_by) => {
  const query =
    "UPDATE returns SET merchant_id = $2, updated_by =$3 WHERE return_id = $1";
  const values = [return_id, merchant_id, updated_by];

  return await db.query(query, values);
};

const cancelReturn = async (return_id) => {
  const query = "DELETE returns WHERE return_id = $1 ";
  const values = [return_id];

  return await db.query(query, values);
};

module.exports = {
  createReturn,
  getReturnList,
  getReturnById,
  updateReturn,
  cancelReturn,
};
