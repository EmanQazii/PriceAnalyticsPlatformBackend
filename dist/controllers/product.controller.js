"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAllProducts = exports.addTestProduct = void 0;
const Product_1 = __importDefault(require("../models/Product"));
const addTestProduct = async (req, res) => {
    try {
        const product = await Product_1.default.create({
            name: "iPhone 14",
            url: "https://example.com/iphone-14",
            brand: "Apple",
            category: "mobile",
            lastPrice: 240000,
        });
        return res.json({
            message: "Test product inserted!",
            product,
        });
    }
    catch (err) {
        return res.status(500).json({ error: err });
    }
};
exports.addTestProduct = addTestProduct;
const getAllProducts = async (req, res) => {
    try {
        const products = await Product_1.default.find().sort({ updatedAt: -1 });
        res.json(products);
    }
    catch (error) {
        res.status(500).json({ message: "Failed to fetch products" });
    }
};
exports.getAllProducts = getAllProducts;
//# sourceMappingURL=product.controller.js.map