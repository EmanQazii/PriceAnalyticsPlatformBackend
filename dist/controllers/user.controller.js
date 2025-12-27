"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getCollection = exports.toggleCollection = void 0;
const User_1 = __importDefault(require("../models/User"));
const toggleCollection = async (req, res) => {
    try {
        const { productId } = req.body;
        const userId = req.user?.id;
        if (!userId) {
            return res.status(401).json({ message: "Not authenticated" });
        }
        const user = await User_1.default.findById(userId);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        // Check if productId is already in collection
        const index = user.collection.indexOf(productId);
        if (index === -1) {
            // Add if not present
            user.collection.push(productId);
        }
        else {
            // Remove if present
            user.collection.splice(index, 1);
        }
        await user.save();
        res.status(200).json({
            message: index === -1 ? "Added to collection" : "Removed from collection",
            collection: user.collection
        });
    }
    catch (error) {
        res.status(500).json({ message: error.message || "Failed to update collection" });
    }
};
exports.toggleCollection = toggleCollection;
const getCollection = async (req, res) => {
    try {
        const userId = req.user?.id;
        if (!userId) {
            return res.status(401).json({ message: "Not authenticated" });
        }
        const user = await User_1.default.findById(userId).populate("collection");
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        res.status(200).json(user.collection);
    }
    catch (error) {
        res.status(500).json({ message: error.message || "Failed to fetch collection" });
    }
};
exports.getCollection = getCollection;
//# sourceMappingURL=user.controller.js.map