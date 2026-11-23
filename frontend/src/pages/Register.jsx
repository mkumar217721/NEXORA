import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserPlus } from "lucide-react";
import { useAuth } from "../context/AuthContext";

function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const updateField = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      await register(form);
      navigate("/dashboard", { replace: true });
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="auth-page">
      <form className="auth-card" onSubmit={submit}>
        <div className="hero-badge">JOIN NEXORA</div>
        <h1>Create your account</h1>
        <p className="section-description">Start with a student account and connect to your campus.</p>
        <div className="auth-fields">
          <label>
            Full name
            <input name="name" value={form.name} onChange={updateField} required autoComplete="name" />
          </label>
          <label>
            Email
            <input name="email" type="email" value={form.email} onChange={updateField} required autoComplete="email" />
          </label>
          <label>
            Password
            <input name="password" type="password" value={form.password} onChange={updateField} required minLength={8} autoComplete="new-password" />
          </label>
          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="primary-btn auth-submit" type="submit" disabled={submitting}>
            <UserPlus size={17} />
            {submitting ? "Creating account..." : "Create account"}
          </button>
          <p className="auth-switch">Already registered? <Link to="/login">Sign in</Link></p>
        </div>
      </form>
    </main>
  );
}

export default Register;
