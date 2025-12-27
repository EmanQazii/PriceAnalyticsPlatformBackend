// import express from "express";
// import { updatePrice } from "../controllers/scraper.controller";
// const router = express.Router();

// router.post("/update-price", updatePrice);

// export default router;
import { Router } from "express";
import { receiveScrapedPrice } from "../controllers/scraper.controller";

const router = Router();

router.post("/price", receiveScrapedPrice);

export default router;
