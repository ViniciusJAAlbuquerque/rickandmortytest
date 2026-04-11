import React from "react";
import { Navigate } from "react-router-dom";
import { isAuthenticated } from "../lib/auth";

type Props = {
  children: React.ReactNode;
};

export function ProtectedRoute({ children }: Props) {
  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}