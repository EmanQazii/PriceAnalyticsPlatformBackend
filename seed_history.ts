import mongoose from "mongoose";
import * as dotenv from "dotenv";
import Product from "./src/models/Product";
import PriceHistory from "./src/models/PriceHistory";

dotenv.config();

/**
 * Seeding Script: Price History Data Generator
 * Goal: Create 6 days of randomized price history for every product
 * so that the charts show trends instead of a single dot.
 */
async function seedPriceHistory() {
    try {
        console.log("🌱 Connecting to database...");
        await mongoose.connect(process.env.MONGO_URI as string);
        console.log("✅ Database connected.");

        const products = await Product.find({});
        console.log(`🔍 Found ${products.length} products to seed.`);

        const now = new Date();
        let totalEntries = 0;

        for (const product of products) {
            const currentPrice = Number(product.price) || 0;

            // Calculate 5 extra entries (for a total of 6 days incl. today)
            for (let i = 1; i <= 5; i++) {
                const timestamp = new Date(now);
                timestamp.setDate(now.getDate() - i);

                // Randomly fluctuate price by +/- 2-5% for demonstration
                const fluctuation = (Math.random() * 0.1) - 0.05; // -5% to +5%
                const seedPrice = Math.round(currentPrice * (1 + fluctuation));

                await PriceHistory.create({
                    productId: product._id,
                    price: seedPrice,
                    website: product.source || "Unknown",
                    timestamp
                });
                totalEntries++;
            }
        }

        console.log(`✅ Successfully seeded ${totalEntries} price history entries.`);
        await mongoose.disconnect();
        console.log("🔌 Database disconnected.");
    } catch (error) {
        console.error("❌ Seeding Error:", error);
        process.exit(1);
    }
}

seedPriceHistory();
