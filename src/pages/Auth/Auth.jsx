import { useState } from "react";
import { useApi } from "../../context/ApiContext";
import "./Auth.css";

export default function Auth() {
  const { login, register } = useApi();
  const [isLogin, setIsLogin] = useState(true);

  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.username || !formData.password) return;

    if (isLogin) {
      await login(formData.username, formData.password);
    } else {
      await register(formData.username, formData.password);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>{isLogin ? "Welcome Back" : "Create Account"}</h1>
        <p className="auth-subtext">
          {isLogin
            ? "Login to continue"
            : "Register to start sharing files"}
        </p>

        <form onSubmit={handleSubmit} className="auth-form">
          <input
            type="text"
            name="username"
            placeholder="Username"
            value={formData.username}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <button type="submit" className="primary-btn">
            {isLogin ? "Login" : "Register"}
          </button>
        </form>

        <button
          className="switch-btn"
          onClick={() => setIsLogin(!isLogin)}
        >
          {isLogin
            ? "Don't have an account? Register"
            : "Already have an account? Login"}
        </button>
      </div>
    </div>
  );
}