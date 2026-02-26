import { Link } from "react-router-dom";
import Lottie from "lottie-react";
import "./NotFound.css";
import notfound from "../../../assets/animations/notfound.json";

export default function NotFound() {
  return (
    <div className="notfound-page">
      <div className="notfound-card">
        <Lottie
          animationData={notfound}
          loop={true}
          className="notfound-animation"
        />

        <h1>404</h1>
        <p className="notfound-text">
          The page you’re looking for doesn’t exist or has been moved.
        </p>

        <div className="notfound-actions">
          <Link to="/" className="primary-btn">
            Go Back Home
          </Link>
        </div>
      </div>
    </div>
  );
}