import React, { useState } from "react";
import { Link } from "react-router-dom";

const Register = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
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
    console.log("Register form submitted:", formData);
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
          <h2>Create your account</h2>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="fullName">Full name</label>
            <input
              type="text"
              id="fullName"
              name="fullName"
              placeholder="Corey Barker"
              value={formData.fullName}
              onChange={handleChange}
              required
            />
          </div>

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
            <label htmlFor="phone">Phone</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              placeholder="(+750) 932-8907"
              value={formData.phone}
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
            Register
          </button>

          <div className="divider">Or</div>

          <button type="button" className="btn btn-dark btn-full">
            Continue with GitHub
          </button>
        </form>

        <div className="form-footer">
          <p>
            By signing up, you agree to the{" "}
            <a href="#terms">Terms of Service</a> and{" "}
            <a href="#privacy">Privacy Policy</a>.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
