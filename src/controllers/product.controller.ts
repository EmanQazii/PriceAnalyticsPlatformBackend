import { Request, Response } from "express";
import Product from "../models/Product";

export const addTestProduct = async (req: Request, res: Response) => {
  try {
    const product = await Product.create({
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
  } catch (err) {
    return res.status(500).json({ error: err });
  }
};

export const getAllProducts = async (req: Request, res: Response) => {
  try {
    const products = await Product.find().sort({ updatedAt: -1 });
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch products" });
  }
};
