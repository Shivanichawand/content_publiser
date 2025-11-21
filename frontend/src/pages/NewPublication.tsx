import { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

export default function NewPublication() {
  const nav = useNavigate();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const create = async () => {
    setLoading(true);
    setError("");
    try {
      await api.post("/publications", { title, content, status: "draft" });
      nav("/publications");
    } catch (err: any) {
      setError(err.response?.data?.errors?.[0] || "Failed to create");
    }
    setLoading(false);
  };

  return (
    <>
      <div className="pub-wrapper">
        <div className="pub-card">

          <h2 className="title">New Publication</h2>

          <input
            placeholder="Title"
            className="input-box"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            placeholder="Content"
            className="textarea-box"
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />

          {loading ? (
            <Loader />
          ) : (
            <button className="btn" onClick={create}>
              Create
            </button>
          )}

          {error && <ErrorMessage message={error} />}

          <button className="back-btn" onClick={() => nav("/publications")}>
            ⬅ Back to Publications
          </button>
        </div>
      </div>

      <style>{`
        * {
          box-sizing: border-box;
        }

        /* Full screen center layout */
        .pub-wrapper {
          width: 100vw;
          height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          background: #f5f7fa;
          padding: 20px;
        }

        /* Card box centered */
        .pub-card {
          background: white;
          padding: 32px;
          width: 100%;
          max-width: 650px; /* Increased width */
          border-radius: 14px;
          box-shadow: 0 5px 20px rgba(0,0,0,0.12);
          text-align: center;
        }

        .title {
          font-size: 28px;
          margin-bottom: 20px;
          font-weight: bold;
          color: #333;
        }

        /* Inputs */
        .input-box,
        .textarea-box {
          width: 100%;
          padding: 14px;
          margin-bottom: 15px;
          font-size: 16px;
          border-radius: 10px;
          border: 1px solid #ccc;
        }

        .textarea-box {
          height: 150px;
          resize: none;
        }

        .input-box:focus,
        .textarea-box:focus {
          outline: none;
          border: 1px solid #d0d0d0;
        }

        /* Button */
        .btn {
          width: 100%;
          padding: 14px;
          background: #8a8a8aff;
          color: white;
          border: none;
          border-radius: 10px;
          font-size: 18px;
          cursor: pointer;
          margin-top: 10px;
        }

        .btn:hover {
          background: #ccc;
        }

        .back-btn {
          margin-top: 15px;
          background: #8a8a8aff;
          padding: 10px 16px;
          border-radius: 8px;
          border: none;
          cursor: pointer;
        }

        .back-btn:hover {
          background: #ccc;
        }

        /* RESPONSIVE */
        @media (max-width: 600px) {
          .pub-card {
            padding: 24px;
            max-width: 100%;
          }

          .title {
            font-size: 22px;
          }
        }
      `}</style>
    </>
  );
}
