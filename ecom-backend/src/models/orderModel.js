import { pool } from "../db.js";

export async function createOrder(userId, items) {
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();
    const [orderRes] = await conn.query("INSERT INTO orders (user_id, status) VALUES (?, ?)", [userId, "PLACED"]);
    const orderId = orderRes.insertId;
    let subtotal = 0;
    for (const it of items) {
      subtotal += it.price * it.quantity;
      await conn.query("INSERT INTO order_items (order_id, product_id, price, quantity) VALUES (?, ?, ?, ?)",
        [orderId, it.product_id, it.price, it.quantity]);
    }
    const tax = +(subtotal * 0.05).toFixed(2);
    const total = +(subtotal + tax).toFixed(2);
    await conn.query("UPDATE orders SET subtotal=?, tax=?, total=? WHERE id = ?", [subtotal, tax, total, orderId]);
    await conn.commit();
    return { orderId, subtotal, tax, total };
  } catch (e) {
    await conn.rollback();
    throw e;
  } finally { conn.release(); }
}
