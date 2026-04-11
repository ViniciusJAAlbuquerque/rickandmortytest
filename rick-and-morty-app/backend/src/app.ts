import express, { Request, Response } from "express";
import cors from "cors";
import { episodesRouter } from "./routes/episodes.routes";
import { requestLogger } from "./middlewares/requestLogger.middleware";
import { errorHandler } from "./middlewares/errorHandler.middleware";

export const app = express();

app.use(cors());
app.use(express.json());

app.use(requestLogger);

app.get("/health", (_req: Request, res: Response) => {
  res.json({ ok: true });
});

app.use("/episodes", episodesRouter);

app.use(errorHandler);