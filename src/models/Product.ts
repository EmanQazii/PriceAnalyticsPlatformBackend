import mongoose, { Document, Schema } from "mongoose";

export interface IProduct extends Document {
  name: string;
  url: string;
  brand: string;
  category: string;
  image?: string;
  source?: string;
  description?: string;
  lastPrice: number;
  updatedAt: Date;
}

const ProductSchema: Schema<IProduct> = new Schema({
  name: { type: String, required: true },
  url: { type: String, required: true },
  brand: { type: String, required: true },
  category: { type: String, required: true },
  image: { type: String, required: false },
  source: { type: String, required: false },
  description: { type: String, required: false },
  lastPrice: { type: Number, required: true },
  updatedAt: { type: Date, default: Date.now },
});

export default mongoose.models.Product || mongoose.model<IProduct>("Product", ProductSchema);
