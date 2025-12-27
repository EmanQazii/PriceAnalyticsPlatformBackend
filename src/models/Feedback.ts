import mongoose, { Schema } from "mongoose";

export interface IFeedback {
    name: string;
    email: string;
    message: string;
    createdAt: Date;
}

const FeedbackSchema: Schema = new Schema({
    name: { type: String, required: true },
    email: { type: String, required: true },
    message: { type: String, required: true },
    createdAt: { type: Date, default: Date.now }
});

export default mongoose.model<IFeedback>("Feedback", FeedbackSchema);
