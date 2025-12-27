"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.receiveScrapedPrice = void 0;
const product_service_1 = require("../services/product.service");
const receiveScrapedPrice = async (req, res) => {
    console.log("Received Scraper Data:", JSON.stringify(req.body, null, 2));
    try {
        const product = await (0, product_service_1.addOrUpdatePrice)(req.body);
        res.status(201).json({ message: "Price stored", product });
    }
    catch (error) {
        console.error("SCRAPER ERROR:", error);
        res.status(500).json({ message: "Failed to store price" });
    }
};
exports.receiveScrapedPrice = receiveScrapedPrice;
// import Product from "../models/Product";
// import PriceHistory from "../models/PriceHistory";
// import { Request, Response } from "express";
// export const updatePrice = async (req: Request, res: Response) => {
//     try {
//         const { name, url, price, website, category } = req.body;
//         let product = await Product.findOne({ name });
//         if (!product) {
//             product = await Product.create({
//                 name,
//                 url,
//                 category,
//                 lastPrice: price,
//                 updatedAt: new Date()
//             });
//         } else {
//             product.lastPrice = price;
//             product.updatedAt = new Date();
//             await product.save();
//         }
//         await PriceHistory.create({
//             productId: product._id,
//             price,
//             website,
//             timestamp: new Date()
//         });
//         res.json({ message: "Price updated", product });
//     } catch (err) {
//         const errorMessage = err instanceof Error ? err.message : "Unknown error";
//         res.status(500).json({ error: errorMessage });
//     }
// };
//# sourceMappingURL=scraper.controller.js.map