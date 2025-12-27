"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
const db_1 = __importDefault(require("./config/db"));
dotenv_1.default.config();
const app = (0, express_1.default)();
app.use((0, cors_1.default)());
app.use(express_1.default.json());
// connect DB
(0, db_1.default)();
// Test route
app.get("/", (req, res) => {
    res.send("Backend is running...");
});
// routers
const product_routes_1 = __importDefault(require("./routes/product.routes"));
app.use("/api/products", product_routes_1.default);
const scraper_routes_1 = __importDefault(require("./routes/scraper.routes"));
app.use("/api/scraper", scraper_routes_1.default);
const analytics_routes_1 = __importDefault(require("./routes/analytics.routes"));
app.use("/api/analytics", analytics_routes_1.default);
const auth_routes_1 = __importDefault(require("./routes/auth.routes"));
app.use("/api/auth", auth_routes_1.default);
const user_routes_1 = __importDefault(require("./routes/user.routes"));
app.use("/api/user", user_routes_1.default);
const feedback_routes_1 = __importDefault(require("./routes/feedback.routes"));
app.use("/api/feedback", feedback_routes_1.default);
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
//# sourceMappingURL=index.js.map