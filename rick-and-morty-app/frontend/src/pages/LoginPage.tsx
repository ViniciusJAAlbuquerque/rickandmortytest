import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login } from "../lib/auth";

export function LoginPage() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      setLoading(true);
      setErrorMessage("");

      await login({ email, password });

      navigate("/", { replace: true });
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Não foi possível entrar."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="login-page login-page-enhanced">
      <div className="login-background-overlay" />

      <div className="login-shell login-shell-enhanced">
        <div className="login-brand-side login-brand-side-enhanced">
          <div className="login-brand-content">
            <span className="login-badge">Rick and Morty Admin</span>

            <h1 className="login-title login-title-enhanced">
              Tudo em um só lugar para acompanhar episódios e personagens
            </h1>

            <p className="login-description login-description-enhanced">
              Entre para acessar a área principal, navegar pelos episódios e ver
              os personagens de cada capítulo de forma organizada.
            </p>

            <div className="login-highlight-list">
              <div className="login-highlight-item">
                <span className="login-highlight-dot" />
                <div>
                  <strong>Lista de episódios</strong>
                  <p>Visualização simples, com filtro, ordenação e cards.</p>
                </div>
              </div>

              <div className="login-highlight-item">
                <span className="login-highlight-dot" />
                <div>
                  <strong>Detalhes por episódio</strong>
                  <p>Veja rapidamente quais personagens aparecem em cada um.</p>
                </div>
              </div>

              <div className="login-highlight-item">
                <span className="login-highlight-dot" />
                <div>
                  <strong>Interface mais limpa</strong>
                  <p>Um visual mais claro, direto e fácil de navegar.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="login-form-side login-form-side-enhanced">
          <div className="login-card login-card-enhanced">
            <div className="login-card-header">
              <h2 className="login-card-title">Entrar</h2>
              <p className="login-card-description">
                Use seu email e sua senha para continuar.
              </p>
            </div>

            <form className="login-form" onSubmit={handleSubmit}>
              <div className="login-field">
                <label htmlFor="email" className="login-label">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="voce@exemplo.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="login-input"
                  autoComplete="email"
                />
              </div>

              <div className="login-field">
                <label htmlFor="password" className="login-label">
                  Senha
                </label>
                <input
                  id="password"
                  type="password"
                  placeholder="Digite sua senha"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="login-input"
                  autoComplete="current-password"
                />
              </div>

              {errorMessage ? (
                <div className="login-error">{errorMessage}</div>
              ) : null}

              <button
                type="submit"
                className="login-submit-button login-submit-button-enhanced"
                disabled={loading}
              >
                {loading ? "Entrando..." : "Entrar"}
              </button>

              <p className="login-switch-text">
                Ainda não tem conta?{" "}
                <Link to="/register" className="login-switch-link">
                  Criar conta
                </Link>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}