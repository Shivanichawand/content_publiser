import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import { FiEdit2 } from "react-icons/fi";
import { AiOutlineDelete } from "react-icons/ai";
import Navbar from "../components/Navbar";

export default function Publications() {
  const [pubs, setPubs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const nav = useNavigate();

  const load = async () => {
    setLoading(true);
    setError("");

    try {
      const res = await api.get("/publications");
      const sorted = res.data.sort((a: any, b: any) => b.id - a.id);
      setPubs(sorted);
    } catch {
      setError("Failed to load publications");
    }

    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const deletePub = async (id: number) => {
    if (!window.confirm("Delete this publication?")) return;
    await api.delete(`/publications/${id}`);
    load();
  };

  const toggleStatus = async (pub: any) => {
    const newStatus = pub.status === "draft" ? "published" : "draft";
    await api.patch(`/publications/${pub.id}`, { status: newStatus });
    load();
  };

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <>
      <div className="pub-wrapper">
        <div className="pub-container">

          <div className="pub-header">
            <div className="header-left">
              <h2 className="header-title">Publications</h2>

              <button
                className="grey-btn"
                onClick={() => nav("/publications/new")}
              >
                + Add New
              </button>
            </div>

            <div className="header-right">
              <Navbar />
            </div>
          </div>

          {pubs.length === 0 && <p className="no-data">No publications found.</p>}

          <div className="pub-list">
            {pubs.map((p) => (
              <div className="pub-card" key={p.id}>
                <div className="pub-card-header">
                  <div className="pub-left">
                    <h3 className="pub-title">{p.title}</h3>

                    <span
                      className="status-chip"
                      style={{
                        borderColor:
                          p.status === "published" ? "#007bff" : "#ff9800",
                        color:
                          p.status === "published" ? "#007bff" : "#ff9800",
                      }}
                    >
                      {p.status}
                    </span>
                  </div>

                  <div className="pub-actions-icons">
                    <button
                      className="icon-btn"
                      onClick={() => nav(`/publications/${p.id}/edit`)}
                    >
                      <FiEdit2 />
                    </button>

                    <button
                      className="icon-btn"
                      onClick={() => deletePub(p.id)}
                    >
                      <AiOutlineDelete />
                    </button>
                  </div>
                </div>

                <p className="pub-content">{p.content}</p>

                <div className="status-btn-wrapper">
                  <button className="grey-btn" onClick={() => toggleStatus(p)}>
                    Change to {p.status === "draft" ? "Published" : "Draft"}
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>

      {/* ---------- CSS STYLING ------------- */}
      <style>{`
        * { box-sizing: border-box; }

        .pub-wrapper {
          width: 100vw;
          min-height: 100vh;
          display: flex;
          justify-content: center;
          padding-top: 40px;
          background: #eef1f5;
        }

        .pub-container {
          width: 100%;
          max-width: 1100px;
          background: white;
          padding: 30px;
          border-radius: 16px;
          box-shadow: 0 6px 20px rgba(0,0,0,0.1);
        }

        /* HEADER */
        .pub-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 30px;
          flex-wrap: wrap;
          gap: 15px;
        }

        .header-left {
          display: flex;
          align-items: center;
          gap: 20px;
          flex-wrap: wrap;
        }

        .header-right {
          display: flex;
          align-items: center;
        }

        /* NAVBAR Logout button styling */
        .header-right button {
          padding: 10px 18px;
          background: #f1f3f4;
          border: none;
          color: #fff;
          border-radius: 8px;
          font-size: 14px;
          cursor: pointer;
          font-weight: 500;
          transition: 0.2s;
        }

        .header-right button:hover {
          background: #f1f3f4;
        }

        .header-title {
          font-size: 36px;
          font-weight: 300;
          margin: 0;
        }

        /* SHARED BUTTON STYLE */
        .grey-btn {
          padding: 10px 15px;
          border: 1px solid #d0d0d0;
          background: #fff;
          color: #555;
          border-radius: 8px;
          cursor: pointer;
          font-size: 14px;
          transition: 0.2s ease;
        }

        .grey-btn:hover {
          background: #f1f3f4;
        }

        /* LIST */
        .pub-list {
          display: flex;
          flex-direction: column;
          gap: 25px;
        }

        .pub-card {
          background: #fafafa;
          padding: 20px;
          border-radius: 12px;
          border: 1px solid #eee;
          box-shadow: 0 4px 12px rgba(0,0,0,0.08);
        }

        .pub-card-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 15px;
        }

        .pub-left {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .pub-title {
          font-size: 20px;
          font-weight: 600;
          margin: 0;
        }

        .status-chip {
          padding: 6px 10px;
          border-radius: 12px;
          border: 1px solid;
          font-size: 10px;
          font-weight: 300;
        }

        .icon-btn {
          width: 40px;
          height: 40px;
          padding: 10px;
          border: 1px solid #d0d0d0;
          background: #fff;
          color: #d0d0d0;
          border-radius: 50%;
          cursor: pointer;
        }

        .icon-btn:hover {
          background: #f1f3f4;
        }

        .pub-content {
          font-size: 12px;
          color: #555;
          max-height: 200px;
          overflow-y: auto;
        }

        .status-btn-wrapper {
          display: flex;
          justify-content: flex-end;
          margin-top: 10px;
        }

        @media (max-width: 600px) {
          .header-left {
            flex-direction: column;
            align-items: flex-start;
          }
          .pub-header {
            justify-content: center;
            text-align: center;
          }
        }
      `}</style>
    </>
  );
}
