"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.addOrUpdatePrice = void 0;
const Product_1 = __importDefault(require("../models/Product"));
const PriceHistory_1 = __importDefault(require("../models/PriceHistory"));
const addOrUpdatePrice = async (data) => {
    const { name, price, website, url, brand, category, image, source, description } = data;
    // RAW DEBUG LOG
    console.log(`[SERVICE] Processing ${name}. Description: "${description}"`);
    // Use findOneAndUpdate with upsert for more reliable updates
    const product = await Product_1.default.findOneAndUpdate({ name }, {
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
    }, { new: true, upsert: true, runValidators: true });
    await PriceHistory_1.default.create({
        productId: product._id,
        price,
        website,
    });
    return product;
};
exports.addOrUpdatePrice = addOrUpdatePrice;
//# sourceMappingURL=product.service.js.map