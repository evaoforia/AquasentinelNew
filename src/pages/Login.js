import React, { useState } from "react";
import { Link } from "react-router-dom";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Login form submitted:", formData);
  };

  return (
    <div className="form-container">
      <div className="logo-container">
        <Link to="/" className="logo">
          S
        </Link>
      </div>

      <div className="mockup-container">
        <div
          style={{
            background: "#2d3748",
            color: "white",
            padding: "20px",
            borderRadius: "8px",
            fontFamily: "monospace",
            fontSize: "14px",
          }}
        >
          <div style={{ marginBottom: "10px" }}>cruip.com</div>
          <div>npm login</div>
        </div>
      </div>

      <div className="form-card">
        <div className="form-header">
          <h2>Sign in to your account</h2>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="corybarker@email.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary btn-full">
            Sign In
          </button>

          <div className="forgot-password">
            <a href="#forgot">Forgot password</a>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
