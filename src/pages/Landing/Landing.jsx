import { useNavigate } from "react-router-dom";
import { LuSend } from "react-icons/lu";
import { RiFolderReceivedFill } from "react-icons/ri";
import { HiOutlineShieldCheck } from "react-icons/hi";
import "./Landing.css";

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="landing-page">
      
      {/* Navbar */}
      <nav className="landing-nav">
        <h2 className="logo">SendEverywhere</h2>
        <button onClick={() => navigate("/login")} className="nav-btn">
          Get Started
        </button>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <h1>Share Files Instantly</h1>
        <p>
          Upload a file, get a code, and let anyone download it securely.
          Fast. Simple. No complications.
        </p>
        <div className="hero-buttons">
          <button onClick={() => navigate("/login")} className="primary-btn">
            Start Sharing
          </button>
        </div>
      </section>

      {/* Features */}
      <section className="features">
        <div className="feature-card">
          <LuSend className="feature-icon" />
          <h3>Easy Upload</h3>
          <p>Upload files instantly and generate a shareable code.</p>
        </div>

        <div className="feature-card">
          <RiFolderReceivedFill className="feature-icon" />
          <h3>Quick Receive</h3>
          <p>Enter the code and download files securely in seconds.</p>
        </div>

        <div className="feature-card">
          <HiOutlineShieldCheck className="feature-icon" />
          <h3>Secure Access</h3>
          <p>loginenticated sharing ensures safe file transfers.</p>
        </div>
      </section>

      {/* How It Works */}
      <section className="how-it-works">
        <h2>How It Works</h2>
        <div className="steps">
          <div className="step">
            <span>1</span>
            <p>Upload your file</p>
          </div>
          <div className="step">
            <span>2</span>
            <p>Share the generated code</p>
          </div>
          <div className="step">
            <span>3</span>
            <p>Recipient downloads instantly</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta">
        <h2>Ready to Share?</h2>
        <button onClick={() => navigate("/login")} className="primary-btn" style={{marginTop: "20px"}}>
          Create Account
        </button>
      </section>

      <footer className="footer">
        <p>© 2026 SendEverywhere. Built with ❤️</p>
      </footer>
    </div>
  );
}