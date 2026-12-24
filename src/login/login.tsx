import { useState } from "react";
import { Mail, Lock, Eye, EyeOff, ChevronDown, Truck } from "lucide-react";

import "./login.css";

type LoginProps = {
  onLoginSuccess: () => void;
};

export const Login = ({ onLoginSuccess }: LoginProps) => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [userType, setUserType] = useState("motorista");

  function handleLogin(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!email || !senha) {
      alert("Por favor, preencha todos os campos.");
      return;
    }

    if (senha === "SenhaSegura123" && email === "joao@email.com") {
      sessionStorage.setItem("token", "mocked_token");

      onLoginSuccess();
    } else {
      alert("Credenciais inválidas. Tente novamente.");
    }
  }

  return (
    <div className="login-container">
      <div className="container"></div>

      <main className="login-page">
        <h1 className="login-title">LOGIN</h1>

        <div className="brand">
          <div className="brand-icon">
            <Truck size={72} strokeWidth={2.5} />
          </div>

          <div className="brand-text">
            <strong>FlowCargas</strong>
            <span>Gestão de Cargas</span>
          </div>
        </div>

        <section className="login-card">
          <h2>Entrar na Conta</h2>

          <p className="login-description">
            Digite suas credenciais para
            <br />
            acessar o sistema
          </p>

          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label htmlFor="email">E-mail:</label>

              <div className="input-wrapper">
                <Mail size={23} />

                <input
                  id="email"
                  type="email"
                  placeholder="seu@email.com"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                />
              </div>
            </div>

            <div className="form-group password-group">
              <label htmlFor="password">Senha:</label>

              <div className="input-wrapper">
                <Lock size={23} />

                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={senha}
                  onChange={(event) => setSenha(event.target.value)}
                />

                <button
                  type="button"
                  className="password-button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
                >
                  {showPassword ? <EyeOff size={23} /> : <Eye size={23} />}
                </button>
              </div>
            </div>

            <div className="form-group user-type-group">
              <label htmlFor="userType">Tipo de Usuario</label>

              <div className="select-wrapper">
                <select
                  id="userType"
                  value={userType}
                  onChange={(event) => setUserType(event.target.value)}
                >
                  <option value="motorista">Motorista</option>
                  <option value="transportadora">Transportadora</option>
                  <option value="gestor">Gestor</option>
                  <option value="administrador">Administrador</option>
                </select>

                <ChevronDown size={24} />
              </div>
            </div>

            <div className="forgot-password">
              <input id="forgot" type="checkbox" />
              <label htmlFor="forgot">Esqueci minha senha</label>
            </div>

            <button type="submit" className="login-button">
              Entrar
            </button>
          </form>
        </section>
      </main>
    </div>
  );
};