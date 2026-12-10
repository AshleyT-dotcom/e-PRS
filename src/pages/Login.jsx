import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    // Pansamantala lang ito. Totoong login ang ilalagay natin kapag may backend na.
    if (!email.trim() || !password.trim()) {
      setError("Wrong username or password.");
      return;
    }
    setError("");
        // Pansamantala: ang email na nagsisimula sa "committee" ay papasok sa Committee portal.
    // Ang backend ang magpapasya ng role kapag meron na.
       const start = email.trim().toLowerCase();
    if (start.startsWith("committee")) {
      navigate("/committee/dashboard");
    } else if (start.startsWith("applicant")) {
      navigate("/applicant/dashboard");
    } else {
      navigate("/dashboard");
    }
  }

  return (
    <div className="login-page">
      <form className="login-card" onSubmit={handleSubmit}>
        <img
          className="login-logo"
          src="/logo.png"
          alt="MSU logo"
          onError={(e) => (e.currentTarget.style.display = "none")}
        />
        <h1 className="login-title">e-PRS</h1>
        <p className="login-school">Mindanao State University at Naawan</p>

        <div className="field">
          <label htmlFor="email">
            Email <span>*</span>
          </label>
          <input
            id="email"
            type="email"
            placeholder="Enter your university email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor="password">
            Password <span>*</span>
          </label>
          <input
            id="password"
            type="password"
            placeholder="Enter your password"
            className={error ? "error" : ""}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {error && <p className="error-text">{error}</p>}
        </div>

        <button type="submit" className="btn-login">
          Login
        </button>
      </form>
    </div>
  );
}