import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { register } from "../lib/auth";

export function RegisterPage() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      setLoading(true);
      setErrorMessage("");

      await register({ name, email, password });

      navigate("/", { replace: true });
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Não foi possível cadastrar."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="login-page">
      <div className="login-shell">
        <div className="login-brand-side">
          <span className="login-badge">Rick and Morty Admin</span>
          <h1 className="login-title">Crie sua conta</h1>
          <p className="login-description">
            Cadastre-se para acessar o painel e explorar os episódios e personagens.
          </p>
        </div>

        <div className="login-form-side">
          <div className="login-card">
            <div className="login-card-header">
              <h2 className="login-card-title">Cadastro</h2>
              <p className="login-card-description">
                Preencha os dados abaixo para criar sua conta.
              </p>
            </div>

            <form className="login-form" onSubmit={handleSubmit}>
              <div className="login-field">
                <label htmlFor="name" className="login-label">
                  Nome
                </label>
                <input
                  id="name"
                  type="text"
                  placeholder="Seu nome"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="login-input"
                />
              </div>

              <div className="login-field">
                <label htmlFor="email" className="login-label">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="seuemail@exemplo.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="login-input"
                />
              </div>

              <div className="login-field">
                <label htmlFor="password" className="login-label">
                  Senha
                </label>
                <input
                  id="password"
                  type="password"
                  placeholder="Mínimo 6 caracteres"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="login-input"
                />
              </div>

              {errorMessage ? <div className="login-error">{errorMessage}</div> : null}

              <button
                type="submit"
                className="login-submit-button"
                disabled={loading}
              >
                {loading ? "Cadastrando..." : "Criar conta"}
              </button>

              <p className="login-switch-text">
                Já tem conta?{" "}
                <Link to="/login" className="login-switch-link">
                  Entrar
                </Link>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}