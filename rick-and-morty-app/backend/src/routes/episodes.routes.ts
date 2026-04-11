import { Router } from "express";
import {
  getEpisodesController,
  getEpisodeDetailsController,
} from "../controllers/episodes.controller";

export const episodesRouter = Router();

episodesRouter.get("/", getEpisodesController);
episodesRouter.get("/:id", getEpisodeDetailsController);