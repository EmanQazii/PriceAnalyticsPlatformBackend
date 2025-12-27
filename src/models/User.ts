import mongoose, { Schema } from "mongoose";

export interface IUser {
    username: string;
    email: string;
    password: string;
    collection: mongoose.Types.ObjectId[];
    createdAt: Date;
}

const UserSchema: Schema = new Schema({
    username: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    collection: [{ type: Schema.Types.ObjectId, ref: 'Product' }],
    createdAt: { type: Date, default: Date.now }
});

export default mongoose.model<IUser>("User", UserSchema);
