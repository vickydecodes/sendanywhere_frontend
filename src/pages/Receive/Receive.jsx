import { useApi } from "../../context/ApiContext";
import "./Receive.css";

export default function Receive() {
  const { file, handleInput, handleDownload, handleReceiveFile } = useApi();

  const hasFile = file.fileUrl !== "";

  return (
    <div className="receive-page">
      <div className="receive-card">
        <div className="receive-header">
          <h1>Receive a File</h1>
          <p>Enter the code shared with you</p>
        </div>

        {!hasFile ? (
          <form onSubmit={handleReceiveFile} className="receive-form">
            <input
              type="text"
              name="code"
              onChange={handleInput}
              placeholder="Enter file code"
              required
            />
            <button type="submit" className="primary-btn">
              Receive File
            </button>
          </form>
        ) : (
          <div className="file-preview">
            <div className="file-info">
              <div className="file-icon">📄</div>
              <div>
                <p className="file-name">{file.originalName}</p>
                <p className="file-status">File ready to download</p>
              </div>
            </div>

            <button className="download-btn" onClick={handleDownload}>
              Download
            </button>
          </div>
        )}
      </div>
    </div>
  );
}