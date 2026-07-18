import { Router } from "express";
import { getCharacters, getDays, getHealth, getPlaces, getStats, getWeapons } from "../controllers/catalogController.js";

export const catalogRouter = Router();

catalogRouter.get("/days", getDays);
catalogRouter.get("/characters", getCharacters);
catalogRouter.get("/weapons", getWeapons);
catalogRouter.get("/places", getPlaces);
catalogRouter.get("/health", getHealth);
catalogRouter.get("/stats", getStats);
