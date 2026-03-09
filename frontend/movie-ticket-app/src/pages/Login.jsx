import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { authenticateUser } from "../api/services";
import { findUserByEmail } from "../utils/storage";

const ADMIN_CREDENTIALS = {
  email: "admin@cinebook.com",
  password: "admin123"
};

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const routeError = location.state?.error || "";

  const [form, setForm] = useState({ email: "", password: "" });
  const [message, setMessage] = useState(routeError);

  const onChange = (event) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const handleUserLogin = async () => {
    setMessage("");

    try {
      const backendUser = await authenticateUser(form.email, form.password);
      if (backendUser) {
        const role = String(backendUser.role || "USER").toUpperCase();
        localStorage.setItem("currentUser", JSON.stringify(backendUser));
        localStorage.setItem("userRole", role === "ADMIN" ? "admin" : "user");
        navigate(role === "ADMIN" ? "/admin" : "/dashboard");
        return;
      }
    } catch (error) {
      // fallback to local mode
    }

    const localUser = findUserByEmail(form.email);
    if (localUser && localUser.password === form.password) {
      const role = String(localUser.role || "USER").toUpperCase();
      localStorage.setItem("currentUser", JSON.stringify(localUser));
      localStorage.setItem("userRole", role === "ADMIN" ? "admin" : "user");
      navigate(role === "ADMIN" ? "/admin" : "/dashboard");
      return;
    }

    setMessage("Invalid user credentials.");
  };

  const handleAdminLogin = () => {
    setMessage("");
    if (form.email === ADMIN_CREDENTIALS.email && form.password === ADMIN_CREDENTIALS.password) {
      localStorage.setItem("userRole", "admin");
      localStorage.setItem("currentUser", JSON.stringify({ name: "Admin", email: form.email, role: "ADMIN" }));
      navigate("/admin");
      return;
    }

    setMessage("Invalid admin login.");
  };

  return (
    <section className="login-container">
      <div className="login-box">
        <h2>Login</h2>
        <input name="email" value={form.email} onChange={onChange} placeholder="Email" />
        <input name="password" value={form.password} onChange={onChange} type="password" placeholder="Password" />

        {message ? <p className="alert-text">{message}</p> : null}

        <div className="auth-buttons">
          <button onClick={handleUserLogin} className="primary-btn login-action">Login as User</button>
          <button onClick={handleAdminLogin} className="secondary-action login-action">Login as Admin</button>
        </div>

        <p className="switch-auth">New user? <Link to="/register">Create account</Link></p>
      </div>
    </section>
  );
}
