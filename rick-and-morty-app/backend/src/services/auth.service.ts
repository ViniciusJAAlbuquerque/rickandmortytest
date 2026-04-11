import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { db } from "../db/database";

const JWT_SECRET = "super_secret_key_change_this";

type UserRow = {
  id: number;
  name: string;
  email: string;
  password_hash: string;
  created_at: string;
};

export function registerUser(payload: {
  name: string;
  email: string;
  password: string;
}) {
  const name = payload.name.trim();
  const email = payload.email.trim().toLowerCase();
  const password = payload.password;

  if (!name || !email || !password) {
    throw new Error("Nome, email e senha são obrigatórios.");
  }

  if (password.length < 6) {
    throw new Error("A senha deve ter pelo menos 6 caracteres.");
  }

  const existing = db
    .prepare("SELECT id FROM users WHERE email = ?")
    .get(email);

  if (existing) {
    throw new Error("Já existe um usuário com esse email.");
  }

  const passwordHash = bcrypt.hashSync(password, 10);

  const result = db
    .prepare(
      `
      INSERT INTO users (name, email, password_hash, created_at)
      VALUES (?, ?, ?, ?)
    `
    )
    .run(name, email, passwordHash, new Date().toISOString());

  const user = db
    .prepare("SELECT id, name, email, created_at FROM users WHERE id = ?")
    .get(result.lastInsertRowid) as {
    id: number;
    name: string;
    email: string;
    created_at: string;
  };

  const token = jwt.sign(
    {
      sub: user.id,
      email: user.email,
      name: user.name,
    },
    JWT_SECRET,
    { expiresIn: "1d" }
  );

  return {
    user,
    token,
  };
}

export function loginUser(payload: { email: string; password: string }) {
  const email = payload.email.trim().toLowerCase();
  const password = payload.password;

  if (!email || !password) {
    throw new Error("Email e senha são obrigatórios.");
  }

  const user = db
    .prepare("SELECT * FROM users WHERE email = ?")
    .get(email) as UserRow | undefined;

  if (!user) {
    throw new Error("Email ou senha inválidos.");
  }

  const isValidPassword = bcrypt.compareSync(password, user.password_hash);

  if (!isValidPassword) {
    throw new Error("Email ou senha inválidos.");
  }

  const token = jwt.sign(
    {
      sub: user.id,
      email: user.email,
      name: user.name,
    },
    JWT_SECRET,
    { expiresIn: "1d" }
  );

  return {
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      created_at: user.created_at,
    },
    token,
  };
}

export function verifyToken(token: string) {
  return jwt.verify(token, JWT_SECRET);
}