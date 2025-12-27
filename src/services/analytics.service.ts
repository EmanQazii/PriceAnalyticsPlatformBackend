import PriceHistory from "../models/PriceHistory";

export const getProductAnalytics = async (productId: string) => {
  const prices = await PriceHistory.find({ productId })
    .sort({ timestamp: 1 });

  if (prices.length === 0) {
    throw new Error("No price history found");
  }

  const priceValues = prices.map(p => p.price);

  const min = Math.min(...priceValues);
  const max = Math.max(...priceValues);
  const avg =
    priceValues.reduce((a, b) => a + b, 0) / priceValues.length;

  // 📈 Trend logic
  let trend = "stable";
  if (priceValues.length >= 2) {
    const first = priceValues[0];
    const last = priceValues[priceValues.length - 1];

    if (last > first) trend = "up";
    else if (last < first) trend = "down";
  }

  return {
    min,
    max,
    avg: Number(avg.toFixed(2)),
    trend,
    totalRecords: priceValues.length,
    history: prices.map(p => ({
      date: p.timestamp.toISOString().split('T')[0],
      price: p.price
    }))
  };
};
