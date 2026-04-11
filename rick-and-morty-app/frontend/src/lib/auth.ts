const AUTH_STORAGE_KEY = "rm_auth";

export type AuthUser = {
  id: number;
  name: string;
  email: string;
  created_at?: string;
};

export type AuthResponse = {
  user: AuthUser;
  token: string;
};

const API_URL = "http://localhost:3001";

export async function register(payload: {
  name: string;
  email: string;
  password: string;
}): Promise<AuthResponse> {
  const response = await fetch(`${API_URL}/auth/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Não foi possível cadastrar.");
  }

  localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(data));
  return data;
}

export async function login(payload: {
  email: string;
  password: string;
}): Promise<AuthResponse> {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Não foi possível entrar.");
  }

  localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(data));
  return data;
}

export function logout() {
  localStorage.removeItem(AUTH_STORAGE_KEY);
}

export function getAuth() {
  const raw = localStorage.getItem(AUTH_STORAGE_KEY);
  if (!raw) return null;

  try {
    return JSON.parse(raw) as AuthResponse;
  } catch {
    return null;
  }
}

export function getToken() {
  return getAuth()?.token ?? "";
}

export function getCurrentUser() {
  return getAuth()?.user ?? null;
}

export function isAuthenticated() {
  return Boolean(getToken());
}