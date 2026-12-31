import express from "express";
import cors from "cors";

import { env } from "./config/env.js";
import { healthRouter } from "./routes/health.routes.js";
import { storiesRouter } from "./routes/stories.routes.js";
import { categoriesRouter } from "./routes/categories.routes.js";
import { requestLogger } from "./middlewares/requestLogger.js";

const app = express();

app.use(requestLogger);

app.disable("x-powered-by");

app.use(
  cors({
    origin: env.CORS_ORIGIN,
  })
);

app.use(express.json());

app.use("/api/health", healthRouter);
app.use("/api/stories", storiesRouter);
app.use("/api/categories", categoriesRouter);

app.use((_req, res) => {
  return res.status(404).json({
    error: "Rota não encontrada",
  });
});

export { app };