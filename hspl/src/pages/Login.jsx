import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("Admin");
  const [message, setMessage] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        {
          email,
          password,
          role: role.trim().toLowerCase(),
        }
      );

      setMessage(res.data.message);

      const user = res.data.user;

      localStorage.setItem("user", JSON.stringify(user));

      if (user.role === "admin") navigate("/admin-dashboard");
      else if (user.role === "doctor") navigate("/doctor-dashboard");
      else navigate("/patient-dashboard");

    } catch (error) {
      setMessage(error.response?.data?.message || "Login Failed");
    }
  };

  return (
    <div
      className="d-flex align-items-center justify-content-center"
      style={{ minHeight: "100vh", background: "#0f172a" }}
    >
      <div
        className="row shadow-lg"
        style={{
          width: "900px",
          borderRadius: "20px",
          overflow: "hidden",
          background: "#fff",
        }}
      >

        {/* LEFT IMAGE SIDE */}
        <div className="col-md-6 d-none d-md-block p-0">
          <img
            src="login.jpg"
            alt="login"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
        </div>

        {/* RIGHT FORM SIDE */}
        <div className="col-md-6 p-5">

          <h3 className="text-center fw-bold mb-4">
            HSPL Login
          </h3>

          {message && (
            <div className="alert alert-info">{message}</div>
          )}

          <form onSubmit={handleLogin}>

            <select
              className="form-select mb-3"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option>Admin</option>
              <option>Doctor</option>
              <option>Patient</option>
            </select>

            <input
              type="email"
              className="form-control mb-3"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              type="password"
              className="form-control mb-3"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button className="btn btn-primary w-100 mb-2">
              Login
            </button>

          </form>

          <div className="text-center">
            <Link to="/register">Create Account</Link>
          </div>

          <div className="text-center mt-2">
            <Link to="/">Home</Link>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Login;