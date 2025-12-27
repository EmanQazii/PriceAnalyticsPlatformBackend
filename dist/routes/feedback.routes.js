"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const feedback_controller_1 = require("../controllers/feedback.controller");
const router = express_1.default.Router();
// POST /api/feedback
router.post("/", feedback_controller_1.submitFeedback);
exports.default = router;
//# sourceMappingURL=feedback.routes.js.map