import { Router } from "express";
import { changeDay, travel } from "../controllers/travelController.js";
import { validateBody } from "../middleware/validate.js";
import { travelSchema } from "../schemas/chatSchemas.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const travelRouter = Router();

travelRouter.post("/travel", validateBody(travelSchema), asyncHandler(travel));
travelRouter.post("/change-day", validateBody(travelSchema), asyncHandler(changeDay));
