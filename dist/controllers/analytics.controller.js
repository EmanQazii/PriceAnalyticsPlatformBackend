"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAnalytics = void 0;
const analytics_service_1 = require("../services/analytics.service");
const getAnalytics = async (req, res) => {
    try {
        const { productId } = req.params;
        const analytics = await (0, analytics_service_1.getProductAnalytics)(productId);
        res.status(200).json(analytics);
    }
    catch (error) {
        res.status(400).json({
            message: error.message || "Failed to fetch analytics"
        });
    }
};
exports.getAnalytics = getAnalytics;
//# sourceMappingURL=analytics.controller.js.map