import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import productRoutes from "./routes/product.js";
import cartRoutes from "./routes/cart.js";
import checkoutRoutes from "./routes/checkout.js";

dotenv.config();
const app = express();

// Middleware
app.use(cors({ origin: "http://localhost:3000", credentials: true }));
app.use(express.json());

// ✅ Root route (moved here, after app = express)
app.get("/", (req, res) => {
  res.send("Backend API is running 🚀");
});

// Health check
app.get("/api/health", (_, res) => res.json({ ok: true }));

// API routes
app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/checkout", checkoutRoutes);

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`));

