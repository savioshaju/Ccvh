import { Router } from "express";
import { loginUser } from "../controllers/userController.js";
import { validateLogin } from "../middleware/userMiddleware.js";

const router = Router();

router.post("/login", validateLogin, loginUser);

export default router;
