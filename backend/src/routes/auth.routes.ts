import { Router, Response } from "express";
import { register, login } from "../controllers/auth.controller";
import { authenticate, AuthRequest } from "../middleware/auth.middleware";

const router = Router();

router.post("/register", register);
router.post("/login", login);

// 🔒 PROFILE (Protected)
router.get("/profile", authenticate, (req: AuthRequest, res: Response) => {
  res.json({
    message: "You are authenticated!",
    user: req.user
  });
});

export default router;
