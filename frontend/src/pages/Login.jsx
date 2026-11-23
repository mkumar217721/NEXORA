import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { LogIn } from "lucide-react";
import { useAuth } from "../context/AuthContext";

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const destination = location.state?.from?.pathname || "/dashboard";

  const updateField = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      await login(form);
      navigate(destination, { replace: true });
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthForm title="Welcome back" subtitle="Sign in to continue to your campus workspace." onSubmit={submit}>
      <label>
        Email
        <input name="email" type="email" value={form.email} onChange={updateField} required autoComplete="email" />
      </label>
      <label>
        Password
        <input name="password" type="password" value={form.password} onChange={updateField} required autoComplete="current-password" />
      </label>
      {error && <p className="form-error" role="alert">{error}</p>}
      <button className="primary-btn auth-submit" type="submit" disabled={submitting}>
        <LogIn size={17} />
        {submitting ? "Signing in..." : "Sign in"}
      </button>
      <p className="auth-switch">New to NEXORA? <Link to="/register">Create an account</Link></p>
    </AuthForm>
  );
}

function AuthForm({ title, subtitle, onSubmit, children }) {
  return (
    <main className="auth-page">
      <form className="auth-card" onSubmit={onSubmit}>
        <div className="hero-badge">NEXORA ACCOUNT</div>
        <h1>{title}</h1>
        <p className="section-description">{subtitle}</p>
        <div className="auth-fields">{children}</div>
      </form>
    </main>
  );
}

export default Login;
