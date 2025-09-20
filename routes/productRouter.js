import { Router } from "express";
import { getAllProducts } from "../middleware/productMiddleware.js";
const router = Router()

router.route('/:id').get(getAllProducts)

export default router