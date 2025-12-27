"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getProductAnalytics = void 0;
const PriceHistory_1 = __importDefault(require("../models/PriceHistory"));
const getProductAnalytics = async (productId) => {
    const prices = await PriceHistory_1.default.find({ productId })
        .sort({ createdAt: 1 });
    if (prices.length === 0) {
        throw new Error("No price history found");
    }
    const priceValues = prices.map(p => p.price);
    const min = Math.min(...priceValues);
    const max = Math.max(...priceValues);
    const avg = priceValues.reduce((a, b) => a + b, 0) / priceValues.length;
    // 📈 Trend logic
    let trend = "stable";
    if (priceValues.length >= 2) {
        const first = priceValues[0];
        const last = priceValues[priceValues.length - 1];
        if (last > first)
            trend = "up";
        else if (last < first)
            trend = "down";
    }
    return {
        min,
        max,
        avg: Number(avg.toFixed(2)),
        trend,
        totalRecords: priceValues.length,
        history: prices.map(p => ({
            date: p.createdAt.toISOString().split('T')[0],
            price: p.price
        }))
    };
};
exports.getProductAnalytics = getProductAnalytics;
//# sourceMappingURL=analytics.service.js.map