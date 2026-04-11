import { createBrowserRouter } from "react-router-dom";
import { EpisodesPage } from "../pages/EpisodesPage";
import { EpisodeDetailsPage } from "../pages/EpisodeDetailsPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <EpisodesPage />,
  },
  {
    path: "/episodes/:id",
    element: <EpisodeDetailsPage />,
  },
]);