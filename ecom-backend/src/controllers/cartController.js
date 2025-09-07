import * as cartModel from "../models/cartModel.js";

export async function getCart(req, res) {
  const userId = req.userId;
  const items = await cartModel.getCartItems(userId);
  const subtotal = items.reduce((s,i)=> s + i.price * i.quantity, 0);
  const tax = +(subtotal * 0.05).toFixed(2);
  const total = +(subtotal + tax).toFixed(2);
  res.json({ items, subtotal, tax, total });
}

export async function addItem(req, res) {
  const userId = req.userId;
  const { productId, quantity } = req.body;
  await cartModel.addToCart(userId, productId, quantity || 1);
  res.status(201).json({ message: "Added" });
}

export async function updateItem(req, res) {
  const userId = req.userId;
  const { id } = req.params;
  const { quantity } = req.body;
  await cartModel.updateCartItem(id, quantity, userId);
  res.json({ message: "Updated" });
}

export async function removeItem(req, res) {
  const userId = req.userId;
  const { id } = req.params;
  await cartModel.removeCartItem(id, userId);
  res.json({ message: "Removed" });
}

export async function clearCart(req, res) {
  const userId = req.userId;
  await cartModel.clearCart(userId);
  res.json({ message: "Cleared" });
}


