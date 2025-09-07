// src/api/api.js
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
  headers: { "Content-Type": "application/json" }
});

// Products
export const fetchProducts = (params) => API.get("/products", { params });
export const fetchProduct = (id) => API.get(`/products/${id}`);

// Cart (use header x-user-id to simulate user)
export const getCart = (userId = 1) => API.get("/cart", { headers: { "x-user-id": userId } });
export const addToCart = (productId, qty = 1, userId = 1) => API.post("/cart", { productId, quantity: qty }, { headers: { "x-user-id": userId } });
export const updateCartItem = (id, qty = 1, userId = 1) => API.patch(`/cart/${id}`, { quantity: qty }, { headers: { "x-user-id": userId } });
export const removeCartItem = (id, userId = 1) => API.delete(`/cart/${id}`, { headers: { "x-user-id": userId } });
export const clearCart = (userId = 1) => API.delete("/cart", { headers: { "x-user-id": userId } });

// Checkout
export const checkout = (userId = 1) => API.post("/checkout", {}, { headers: { "x-user-id": userId } });

export default API;
