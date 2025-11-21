import { useState } from "react";
import api from "../api/axios";
import { useNavigate, Link } from "react-router-dom";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

export default function Signup() {
  const nav = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const submit = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await api.post("/signup", form);
      localStorage.setItem("token", res.data.token);
      nav("/publications");
    } catch (err: any) {
      setError(err.response?.data?.errors?.[0] || "Something went wrong");
    }
    setLoading(false);
  };

  return (
    <div className="signup-container">
      <h2 className="title">Signup</h2>

      <input
        className="input-box"
        placeholder="Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />

      <input
        className="input-box"
        placeholder="Email"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />

      <input
        className="input-box"
        type="password"
        placeholder="Password"
        value={form.password}
        onChange={(e) => setForm({ ...form, password: e.target.value })}
      />

      {loading ? (
        <Loader />
      ) : (
        <button className="signup-btn" onClick={submit}>
          Signup
        </button>
      )}

      {error && <ErrorMessage message={error} />}

      <p className="login-link">
        Already have an account? <Link to="/">Login</Link>
      </p>

      {/* ---------- CSS BELOW ---------- */}
    <style>{`
        .signup-container {
          max-width: 400px;
          margin: 60px auto;
          padding: 30px;
          background: #ffffff;
          border-radius: 12px;
          box-shadow: 0 4px 20px rgba(0,0,0,0.1);
          text-align: center;
        }

        .title {
          font-size: 28px;
          font-weight: bold;
          margin-bottom: 20px;
          color: #333;
        }

        .input-box {
          width: 100%;
          padding: 12px 15px;
          margin: 10px 0;
          border-radius: 8px;
          border: 1px solid #ccc;
          font-size: 16px;
          transition: all 0.3s ease;
        }

        .input-box:focus {
          border-color: #7b61ff;
          box-shadow: 0 0 5px rgba(123, 97, 255, 0.5);
        }

        .signup-btn {
          width: 100%;
          padding: 12px;
          margin-top: 10px;
          border: none;
          border-radius: 8px;
          background: linear-gradient(135deg, #7b61ff, #5ea3ff);
          color: white;
          font-size: 18px;
          cursor: pointer;
          transition: 0.3s ease;
        }

        .signup-btn:hover {
          background: linear-gradient(135deg, #6a52ff, #4b92ff);
          transform: translateY(-2px);
        }

        .login-link {
          margin-top: 15px;
          font-size: 14px;
        }

        .login-link a {
          color: #5a3dff;
          font-weight: bold;
          text-decoration: none;
        }

        .login-link a:hover {
          text-decoration: underline;
        }

        /* Responsive */
        @media (max-width: 480px) {
          .signup-container {
            width: 90%;
            padding: 20px;
          }

          .title {
            font-size: 24px;
          }

          .signup-btn {
            font-size: 16px;
          }
        }
      `}</style>
    </div>
  );
}
