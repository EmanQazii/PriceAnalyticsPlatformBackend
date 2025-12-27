"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const product_controller_1 = require("../controllers/product.controller");
const router = (0, express_1.Router)();
router.post("/add-test", product_controller_1.addTestProduct);
router.get("/", product_controller_1.getAllProducts);
exports.default = router;
//# sourceMappingURL=product.routes.js.map