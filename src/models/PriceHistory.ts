import mongoose, { Document, Schema } from "mongoose";

export interface IPriceHistory extends Document {
  productId: mongoose.Types.ObjectId;
  price: number;
  timestamp: Date;
  website: string;
}

const PriceHistorySchema: Schema<IPriceHistory> = new Schema({
  productId: { type: Schema.Types.ObjectId, ref: "Product", required: true },
  price: { type: Number, required: true },
  timestamp: { type: Date, default: Date.now },
  website: { type: String },
});

export default mongoose.models.PriceHistory || mongoose.model<IPriceHistory>("PriceHistory", PriceHistorySchema);
