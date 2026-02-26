import { useNavigate } from "react-router-dom";
import { LuSend } from "react-icons/lu";
import { RiFolderReceivedFill } from "react-icons/ri";
import { HiOutlineFolder } from "react-icons/hi";
import { useApi } from "../../context/ApiContext";
import "./Main.css";

export default function Main() {
  const navigate = useNavigate();
  const { user, logout } = useApi();

  const handleNavigate = (page) => {
    navigate(`/${page}`);
  };

  return (
    <div className="main-page">
      {/* Top Bar */}
      <div className="main-topbar">
        <div className="welcome">
          👋 Welcome, <span>{user || "User"}</span>
        </div>
        <button className="logout-btn" onClick={logout}>
          Logout
        </button>
      </div>

      {/* Hero Section */}
      <div className="main-hero">
        <h1>Send Files Anywhere</h1>
        <p>Fast. Secure. Simple.</p>

        <div className="action-buttons">
          <button
            onClick={() => handleNavigate("send")}
            className="action-btn send"
          >
            <LuSend className="icon" />
            <span>Send File</span>
          </button>

          <button
            onClick={() => handleNavigate("receive")}
            className="action-btn receive"
          >
            <RiFolderReceivedFill className="icon" />
            <span>Receive File</span>
          </button>
          <button
  onClick={() => handleNavigate("shares")}
  className="action-btn shares"
>
  <HiOutlineFolder className="icon" />
  <span>My Shares</span>
</button>
        </div>
      </div>
    </div>
  );
}