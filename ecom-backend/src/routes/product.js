import { Router } from "express";
import { listProducts, getProduct } from "../controllers/productsControllers.js";
const router = Router();

router.get("/", listProducts);      // /api/products?category=electronics
router.get("/:id", getProduct);

export default router;
