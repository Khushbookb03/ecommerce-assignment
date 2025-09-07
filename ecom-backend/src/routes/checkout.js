import { Router } from "express";
import { attachUser } from "../middleware/attachUser.js";
import { checkout } from "../controllers/checkoutController.js";

const router = Router();
router.use(attachUser);
router.post("/", checkout);

export default router;
