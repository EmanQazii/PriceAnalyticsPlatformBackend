import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "./src/models/Product";

dotenv.config();

const test = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI as string);
        console.log("Connected to DB");

        const name = "Test Product " + Date.now();
        console.log("Creating product:", name);



        console.log("SCHEMA KEYS AT END:", Object.keys(Product.schema.obj).join(", "));

        await mongoose.disconnect();
    } catch (err) {
        console.error("TEST FAILED:", err);
    }
};

test();
