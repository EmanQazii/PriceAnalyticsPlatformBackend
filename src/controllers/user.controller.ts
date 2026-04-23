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

        // Check if productId is already in favorites
        const index = user.favorites.indexOf(productId as any);

        if (index === -1) {
            // Add if not present
            user.favorites.push(productId as any);
        } else {
            // Remove if present
            user.favorites.splice(index, 1);
        }

        await user.save();

        res.status(200).json({
            message: index === -1 ? "Added to favorites" : "Removed from favorites",
            favorites: user.favorites
        });

    } catch (error: any) {
        res.status(500).json({ message: error.message || "Failed to update favorites" });
    }
};

export const getCollection = async (req: AuthRequest, res: Response) => {
    try {
        const userId = req.user?.id;

        if (!userId) {
            return res.status(401).json({ message: "Not authenticated" });
        }

        const user = await User.findById(userId).populate("favorites");
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        // Map lastPrice to price to avoid NaN on frontend
        const formattedFavorites = user.favorites.map((p: any) => ({
            ...p.toObject(),
            price: p.lastPrice,
            id: p._id
        }));

        res.status(200).json(formattedFavorites);

    } catch (error: any) {
        res.status(500).json({ message: error.message || "Failed to fetch favorites" });
    }
};
