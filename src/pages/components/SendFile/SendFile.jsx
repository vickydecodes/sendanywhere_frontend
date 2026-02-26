/* eslint-disable react/prop-types */
import { FaFileAlt } from "react-icons/fa";
import "./SendFile.css";

export default function SendFile({ handleFileInput, name }) {
  return (
    <label className="custom-file-upload">
      <div className="upload-content">
        <FaFileAlt className="upload-icon" />

        <div className="upload-text">
          {name ? (
            <>
              <span className="file-name">{name}</span>
              <small>File selected</small>
            </>
          ) : (
            <>
              <span>Click to upload a file</span>
              <small>Any file type supported</small>
            </>
          )}
        </div>
      </div>

      <input type="file" onChange={handleFileInput} />
    </label>
  );
}