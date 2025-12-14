import { Router } from "express";
import {
  addSweet,
  getAllSweets,
  searchSweets,
  updateSweet,
  deleteSweet,
  purchaseSweet,
  restockSweet
} from "../controllers/sweet.controller";
import { authenticate, isAdmin } from "../middleware/auth.middleware";

const router = Router();

router.get("/search", authenticate, searchSweets);
router.post("/", authenticate, addSweet);
router.get("/", authenticate, getAllSweets);
router.put("/:id", authenticate, updateSweet);
router.delete("/:id", authenticate, isAdmin, deleteSweet);
router.post("/:id/purchase", authenticate, purchaseSweet);
router.post("/:id/restock", authenticate, isAdmin, restockSweet);

export default router;
