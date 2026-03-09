import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../api/services";
import { addUser, findUserByEmail } from "../utils/storage";

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", city: "Hyderabad" });
  const [message, setMessage] = useState("");

  const onChange = (event) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const onSubmit = async (event) => {
    event.preventDefault();

    if (findUserByEmail(form.email)) {
      setMessage("Account already exists with this email.");
      return;
    }

    const userPayload = {
      name: form.name,
      email: form.email,
      password: form.password,
      city: form.city,
      role: "USER"
    };

    let savedUser = null;
    try {
      const response = await registerUser(userPayload);
      savedUser = response?.data || null;
    } catch (error) {
      // fallback local storage
    }

    const localUser = addUser(userPayload);
    localStorage.setItem("currentUser", JSON.stringify(savedUser || userPayload || localUser));
    localStorage.setItem("selectedCity", form.city);
    localStorage.setItem("userRole", "user");

    navigate("/dashboard");
  };

  return (
    <section className="login-container">
      <form className="login-box" onSubmit={onSubmit}>
        <h2>Create Account</h2>
        <input name="name" value={form.name} onChange={onChange} placeholder="Full name" required />
        <input name="email" value={form.email} onChange={onChange} type="email" placeholder="Email" required />
        <input name="password" value={form.password} onChange={onChange} type="password" placeholder="Password" required />
        <select name="city" value={form.city} onChange={onChange}>
          <option>Hyderabad</option>
          <option>Bengaluru</option>
          <option>Chennai</option>
          <option>Mumbai</option>
          <option>Delhi</option>
        </select>

        {message ? <p className="alert-text">{message}</p> : null}

        <button type="submit">Register</button>
        <p className="switch-auth">Already registered? <Link to="/login">Login</Link></p>
      </form>
    </section>
  );
}
