import mongoose from "mongoose";
import Product from "./src/models/Product";
import * as dotenv from "dotenv";

dotenv.config();

async function check_db() {
    try {
        await mongoose.connect(process.env.MONGO_URI as string);
        const amz = await Product.find({ source: "Amazon" });
        console.log(`FOUND ${amz.length} AMAZON PRODUCTS`);
        amz.forEach(p => {
            console.log(` - [${p.category}] ${p.name.substring(0, 50)}`);
        });

        await mongoose.disconnect();
    } catch (err) {
        console.error(err);
    }
}

check_db();
