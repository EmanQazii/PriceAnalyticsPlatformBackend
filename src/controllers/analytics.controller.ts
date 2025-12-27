import { Request, Response } from "express";
import { getProductAnalytics } from "../services/analytics.service";

export const getAnalytics = async (req: Request, res: Response) => {
  try {
    const { productId } = req.params;

    const analytics = await getProductAnalytics(productId);

    res.status(200).json(analytics);
  } catch (error: any) {
    res.status(400).json({
      message: error.message || "Failed to fetch analytics"
    });
  }
};
