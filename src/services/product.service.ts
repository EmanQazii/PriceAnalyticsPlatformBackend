import Product from "../models/Product";
import PriceHistory from "../models/PriceHistory";

interface PriceInput {
  name: string;
  price: number;
  website: string;
  url: string;
  brand: string;
  category: string;
  image?: string;
  source?: string;
  description?: string;
}

export const addOrUpdatePrice = async (data: PriceInput) => {
  const { name, price, website, url, brand, category, image, source, description } = data;

  // RAW DEBUG LOG
  console.log(`[SERVICE] Processing ${name}. Description: "${description}"`);

  // Use findOneAndUpdate with upsert for more reliable updates
  const product = await Product.findOneAndUpdate(
    { name },
    {
      $set: {
        url,
        brand,
        category,
        image,
        source,
        description,
        lastPrice: price,
        updatedAt: new Date()
      }
    },
    { new: true, upsert: true, runValidators: true }
  );

  await PriceHistory.create({
    productId: product._id,
    price,
    website,
  });

  return product;
};
