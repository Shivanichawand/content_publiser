import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api/axios";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

export default function EditPublication() {
  const { id } = useParams();
  const nav = useNavigate();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get(`/publications/${id}`);
        setTitle(res.data.title);
        setContent(res.data.content);
      } catch {
        setError("Failed to load");
      }
      setLoading(false);
    };
    load();
  }, [id]);

  const update = async () => {
    setLoading(true);
    setError("");
    try {
      await api.patch(`/publications/${id}`, { title, content });
      nav("/publications");
    } catch {
      setError("Failed to update");
    }
    setLoading(false);
  };

  if (loading) return <Loader />;

  return (
    <>
      <div className="pub-wrapper">
        <div className="pub-card">

          <h2 className="title">Edit Publication</h2>

          {error && <ErrorMessage message={error} />}

          <input
            placeholder="Title"
            className="input-box"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            value={content}
            className="textarea-box"
            onChange={(e) => setContent(e.target.value)}
          />

          <button className="btn" onClick={update}>Update</button>

          <button className="back-btn" onClick={() => nav("/publications")}>
            ⬅ Back
          </button>
        </div>
      </div>

      <style>{`
        * {
          box-sizing: border-box;
        }

        /* full screen center */
        .pub-wrapper {
          width: 100vw;
          height: 100vh;
          background: #f5f7fa;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 20px;
        }

        /* main card */
        .pub-card {
          width: 100%;
          max-width: 650px; /* increased width */
          background: white;
          padding: 32px;
          border-radius: 14px;
          box-shadow: 0 4px 15px rgba(0,0,0,0.1);
          text-align: center;
        }

        .title {
          font-size: 28px;
          margin-bottom: 20px;
          font-weight: 600;
        }

        .input-box {
          width: 100%;
          padding: 14px;
          margin-bottom: 15px;
          border: 1px solid #ccc;
          border-radius: 10px;
          font-size: 16px;
        }

        .textarea-box {
          width: 100%;
          height: 150px;
          padding: 14px;
          border: 1px solid #ccc;
          border-radius: 10px;
          margin-bottom: 15px;
          resize: none;
          font-size: 16px;
        }

        .input-box:focus,
        .textarea-box:focus {
          outline: none;
          border-color: #8a8a8aff;
        }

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
          background: #ddd;
          padding: 10px 16px;
          border-radius: 8px;
          cursor: pointer;
          border: none;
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
