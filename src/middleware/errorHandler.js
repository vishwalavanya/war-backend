import { ZodError } from "zod";
import { AppError } from "../utils/appError.js";
import { logger } from "../utils/logger.js";

export function notFoundHandler(req, _res, next) {
  next(new AppError(`Route not found: ${req.method} ${req.originalUrl}`, 404));
}

export function errorHandler(error, _req, res, _next) {
  if (error instanceof ZodError) {
    return res.status(400).json({
      error: "ValidationError",
      message: "Invalid request body.",
      details: error.flatten()
    });
  }

  const statusCode = error instanceof AppError ? error.statusCode : 500;
  if (statusCode >= 500) logger.error("Unhandled request error", error);

  res.status(statusCode).json({
    error: error.name || "Error",
    message: error.message || "Internal server error",
    details: error.details
  });
}
