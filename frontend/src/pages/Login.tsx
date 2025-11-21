import { useState } from "react";
import api from "../api/axios";
import { useNavigate, Link } from "react-router-dom";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

export default function Login() {
  const nav = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const submit = async () => {
    setLoading(true);
    setError("");

    try {
      const res = await api.post("/login", { email, password });
      localStorage.setItem("token", res.data.token);
      nav("/publications");
    } catch {
      setError("Invalid email or password");
    }

    setLoading(false);
  };

  return (
    <>
      <div className="login-wrapper">
        <div className="login-card">
          <h2 className="title">Login</h2>

          <input
            placeholder="Email"
            value={email}
            className="input-box"
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            className="input-box"
            onChange={(e) => setPassword(e.target.value)}
          />

          {loading ? (
            <Loader />
          ) : (
            <button className="btn" onClick={submit}>
              Login
            </button>
          )}

          {error && <ErrorMessage message={error} />}

          <p className="bottom-text">
            Don’t have an account? <Link to="/signup">Signup</Link>
          </p>
        </div>
      </div>

      <style>{`
        * {
          box-sizing: border-box;
        }

        .login-wrapper {
          width: 100vw;
          height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          background: #f5f7fa;
          padding: 0;
          margin: 0;
          position: fixed;
          top: 0;
          left: 0;
        }

        .login-card {
          background: white;
          padding: 32px;
          width: 100%;
          max-width: 380px;
          border-radius: 12px;
          box-shadow: 0 4px 15px rgba(0,0,0,0.1);
          text-align: center;
        }

        .title {
          margin-bottom: 20px;
          font-size: 26px;
          font-weight: bold;
          color: #333;
        }

        .input-box {
          width: 100%;
          padding: 12px;
          margin-bottom: 15px;
          border: 1px solid #ccc;
          border-radius: 8px;
          font-size: 16px;
        }

        .input-box:focus {
          outline: none;
          border-color: #007bff;
        }

        .btn {
          width: 100%;
          padding: 12px;
          background: #007bff;
          color: white;
          border: none;
          border-radius: 8px;
          font-size: 18px;
          cursor: pointer;
          margin-top: 10px;
        }

        .btn:hover {
          background: #005fcc;
        }

        .bottom-text {
          margin-top: 15px;
          font-size: 14px;
        }
      `}</style>
    </>
  );
}
