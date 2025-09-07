import { getCartItems, clearCart } from "../models/cartModel.js";
import { createOrder } from "../models/orderModel.js";

export async function checkout(req, res) {
  const userId = req.userId;
  const items = await getCartItems(userId);
  if (!items.length) return res.status(400).json({ message: "Cart empty" });
  const result = await createOrder(userId, items);
  await clearCart(userId);
  res.json({ success: true, order: result });
}
