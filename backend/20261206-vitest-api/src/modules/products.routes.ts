import { Router } from "express";
import { productController } from "./product.controller.js";
const router: Router = Router();
router.get("/products", async (req, res, next) => await productController.list(req, res, next));
router.post("/products", async (req, res, next) => await productController.create(req, res, next))
export default router;