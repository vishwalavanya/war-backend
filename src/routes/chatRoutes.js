import { Router } from "express";
import { chat } from "../controllers/chatController.js";
import { validateBody } from "../middleware/validate.js";
import { chatSchema } from "../schemas/chatSchemas.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const chatRouter = Router();

chatRouter.post("/chat", validateBody(chatSchema), asyncHandler(chat));
