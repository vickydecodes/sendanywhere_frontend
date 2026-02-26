import { useEffect, useState } from "react";
import { useApi } from "../../context/ApiContext";
import "./Shares.css";

export default function MyShares() {
  const { fetchMyShares } = useApi();
  const [shares, setShares] = useState([]);

  useEffect(() => {
    const loadShares = async () => {
      const data = await fetchMyShares();
      setShares(data || []);
    };

    loadShares();
  }, []);

  return (
    <div className="shares-page">
      <div className="shares-card">
        <h1>My Shared Files</h1>

        {shares.length === 0 ? (
          <p className="empty-text">No files shared yet.</p>
        ) : (
          <div className="shares-list">
            {shares.map((share) => (
              <div key={share.id} className="share-item">
                <div className="share-info">
                  <p className="file-name">{share.original_name}</p>
                  <p className="file-date">
                    {new Date(share.created_at).toLocaleString()}
                  </p>
                </div>

                <div className="share-actions">
                  <span className="code-box">{share.code}</span>
                  <button
                    onClick={() =>
                      window.open(`${import.meta.env.VITE_FRONTEND_PORT}/download/${share.code}`)
                    }
                  >
                    Download
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}