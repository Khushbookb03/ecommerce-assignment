import { pool } from "../db.js";

export async function getAllProducts({ category, sort } = {}) {
  let sql = "SELECT * FROM products";
  const params = [];
  if (category) { sql += " WHERE category = ?"; params.push(category); }
  if (sort === "price_asc") sql += " ORDER BY price ASC";
  else if (sort === "price_desc") sql += " ORDER BY price DESC";
  else sql += " ORDER BY id ASC";
  const [rows] = await pool.query(sql, params);
  return rows;
}

export async function getProductById(id) {
  const [rows] = await pool.query("SELECT * FROM products WHERE id = ?", [id]);
  return rows[0] || null;
}
