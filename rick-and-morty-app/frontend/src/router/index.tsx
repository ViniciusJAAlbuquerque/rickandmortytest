import React from "react";
import { createBrowserRouter } from "react-router-dom";
import { EpisodesPage } from "../pages/EpisodesPage";
import { EpisodeDetailsPage } from "../pages/EpisodeDetailsPage";
import { LoginPage } from "../pages/LoginPage";
import { RegisterPage } from "../pages/RegisterPage";
import { ProtectedRoute } from "../components/ProtectedRoute";

export const router = createBrowserRouter([
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "/register",
    element: <RegisterPage />,
  },
  {
    path: "/",
    element: (
      <ProtectedRoute>
        <EpisodesPage />
      </ProtectedRoute>
    ),
  },
  {
    path: "/episodes/:id",
    element: (
      <ProtectedRoute>
        <EpisodeDetailsPage />
      </ProtectedRoute>
    ),
  },
]);