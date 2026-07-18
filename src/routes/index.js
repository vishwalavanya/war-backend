import { Router } from "express";
import { chatRouter } from "./chatRoutes.js";
import { travelRouter } from "./travelRoutes.js";
import { catalogRouter } from "./catalogRoutes.js";

export const router = Router();

router.get("/", (_req, res) => {
  res.json({
    service: "Mahabharata Time Travel",
    guide: "Krishna",
    status: "ready"
  });
});

router.use(chatRouter);
router.use(travelRouter);
router.use(catalogRouter);
