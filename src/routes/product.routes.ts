import { Router } from "express";
import { getAllProducts, addTestProduct } from "../controllers/product.controller";

const router = Router();

router.post("/add-test", addTestProduct);
router.get("/", getAllProducts);
export default router;
