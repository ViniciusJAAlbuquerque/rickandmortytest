import { Request, Response, NextFunction } from "express";
import {
  getEpisodes,
  getEpisodeDetails,
} from "../services/rickAndMorty.service";

export async function getEpisodesController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const { page, name } = req.query;

    const data = await getEpisodes({
      page: page as string | undefined,
      name: name as string | undefined,
    });

    res.json(data);
  } catch (error) {
    next(error);
  }
}

export async function getEpisodeDetailsController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const { id } = req.params;
    const data = await getEpisodeDetails(id);
    res.json(data);
  } catch (error) {
    next(error);
  }
}