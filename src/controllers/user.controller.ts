import { Response } from "express";
import User from "../models/User";
import Product from "../models/Product";
import { AuthRequest } from "../middleware/auth";

export const toggleCollection = async (req: AuthRequest, res: Response) => {
    try {
        const { productId } = req.body;
        const userId = req.user?.id;

        if (!userId) {
            return res.status(401).json({ message: "Not authenticated" });
        }

        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        // Check if productId is already in collection
        const index = user.collection.indexOf(productId as any);

        if (index === -1) {
            // Add if not present
            user.collection.push(productId as any);
        } else {
            // Remove if present
            user.collection.splice(index, 1);
        }

        await user.save();

        res.status(200).json({
            message: index === -1 ? "Added to collection" : "Removed from collection",
            collection: user.collection
        });

    } catch (error: any) {
        res.status(500).json({ message: error.message || "Failed to update collection" });
    }
};

export const getCollection = async (req: AuthRequest, res: Response) => {
    try {
        const userId = req.user?.id;

        if (!userId) {
            return res.status(401).json({ message: "Not authenticated" });
        }

        const user = await User.findById(userId).populate("collection");
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        res.status(200).json(user.collection);

    } catch (error: any) {
        res.status(500).json({ message: error.message || "Failed to fetch collection" });
    }
};
