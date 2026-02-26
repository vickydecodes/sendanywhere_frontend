import "./Send.css";
import { useApi } from "../../context/ApiContext";
import SendFile from "../components/SendFile/SendFile";

export default function Send() {
  const {
    code,
    handleFileInput,
    handleSubmit,
    clearData,
    formData,
    name,
    handleCopy,
  } = useApi();

  const hasFile = formData.file !== null;
  const hasCode = code !== null && code !== "";

  return (
    <div className="send-page">
      <div className="send-card">
        <div className="send-header">
          <h1>Send a File</h1>
          <p>Upload your file and share the generated code</p>
        </div>

        {!hasCode ? (
          <form onSubmit={handleSubmit} className="send-form">
            <SendFile handleFileInput={handleFileInput} name={name} />

            <button type="submit" className="primary-btn">
              Upload & Generate Code
            </button>

            {hasFile && (
              <button
                type="button"
                onClick={clearData}
                className="secondary-btn"
              >
                Clear
              </button>
            )}
          </form>
        ) : (
          <div className="code-display">
            <p className="success-text">File uploaded successfully 🎉</p>

            <div
              className="code-box"
              onClick={handleCopy}
              title="Click to copy"
            >
              {code}
            </div>

            <p className="hint-text">
              Share this code with the recipient
            </p>

            <button onClick={clearData} className="secondary-btn">
              Upload Another File
            </button>
          </div>
        )}
      </div>
    </div>
  );
}