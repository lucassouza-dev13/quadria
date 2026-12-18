import type { Request, Response, NextFunction } from "express";

export function requestLogger(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  const start = Date.now();
  const path = req.path;

  res.on("finish", () => {
    const duration = Date.now() - start;

    console.log(
  `[INFO] ${req.method} ${path} - ${res.statusCode} - ${duration}ms`
);
  });

  next();
}