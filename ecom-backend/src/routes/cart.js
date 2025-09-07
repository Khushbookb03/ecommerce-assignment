import { Router } from "express";
import { attachUser } from "../middleware/attachUser.js";
import { getCart, addItem, updateItem, removeItem, clearCart } from "../controllers/cartController.js";

const router = Router();
router.use(attachUser);
router.get("/", getCart);
router.post("/", addItem);
router.patch("/:id", updateItem);
router.delete("/:id", removeItem);
router.delete("/", clearCart);

export default router;
