import { useNavigate } from "react-router-dom";
import { logoutUser } from "../utils/logout";

export default function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutUser(navigate);
  };

  return (
    <button 
      onClick={handleLogout}
      style={{
        padding: "8px 14px",
        background: "#e63946",
        color: "#fff",
        border: "none",
        borderRadius: "6px",
        cursor: "pointer"
      }}
    >
      Logout
    </button>
  );
}
