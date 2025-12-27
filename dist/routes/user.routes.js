"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const user_controller_1 = require("../controllers/user.controller");
const auth_1 = require("../middleware/auth");
const router = express_1.default.Router();
// GET /api/user/collection - Get user's collection
router.get("/collection", auth_1.authMiddleware, user_controller_1.getCollection);
// POST /api/user/collection - Toggle product in collection
router.post("/collection", auth_1.authMiddleware, user_controller_1.toggleCollection);
exports.default = router;
//# sourceMappingURL=user.routes.js.map