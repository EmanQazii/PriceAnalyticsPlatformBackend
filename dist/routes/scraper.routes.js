"use strict";
// import express from "express";
// import { updatePrice } from "../controllers/scraper.controller";
// const router = express.Router();
Object.defineProperty(exports, "__esModule", { value: true });
// router.post("/update-price", updatePrice);
// export default router;
const express_1 = require("express");
const scraper_controller_1 = require("../controllers/scraper.controller");
const router = (0, express_1.Router)();
router.post("/price", scraper_controller_1.receiveScrapedPrice);
exports.default = router;
//# sourceMappingURL=scraper.routes.js.map