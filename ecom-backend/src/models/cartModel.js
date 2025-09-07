import { pool } from "../db.js";

export async function getCartItems(userId) {
  const [rows] = await pool.query(
    `SELECT ci.id, ci.product_id, p.name, p.price, p.image, ci.quantity
     FROM cart_items ci
     JOIN products p ON p.id = ci.product_id
     WHERE ci.user_id = ?`, [userId]
  );
  return rows;
}

export async function addToCart(userId, productId, qty=1) {
  await pool.query(
    `INSERT INTO cart_items (user_id, product_id, quantity)
     VALUES (?, ?, ?)
     ON DUPLICATE KEY UPDATE quantity = quantity + VALUES(quantity)`,
    [userId, productId, qty]
  );
}

export async function updateCartItem(id, qty, userId) {
  await pool.query("UPDATE cart_items SET quantity = ? WHERE id = ? AND user_id = ?", [qty, id, userId]);
}

export async function removeCartItem(id, userId) {
  await pool.query("DELETE FROM cart_items WHERE id = ? AND user_id = ?", [id, userId]);
}

export async function clearCart(userId) {
  await pool.query("DELETE FROM cart_items WHERE user_id = ?", [userId]);
}
