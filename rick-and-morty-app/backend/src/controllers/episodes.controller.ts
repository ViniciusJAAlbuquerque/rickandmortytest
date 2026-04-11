import { Request, Response, NextFunction } from "express";
import {
  getEpisodes,
  getEpisodeDetails,
} from "../services/rickAndMorty.service";

function getSingleQueryParam(value: unknown): string | undefined {
  if (typeof value === "string") return value;
  if (Array.isArray(value) && typeof value[0] === "string") return value[0];
  return undefined;
}

export async function getEpisodesController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const page = getSingleQueryParam(req.query.page);
    const name = getSingleQueryParam(req.query.name);

    const data = await getEpisodes({
      page,
      name,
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
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;

    const data = await getEpisodeDetails(id);
    res.json(data);
  } catch (error) {
    next(error);
  }
}