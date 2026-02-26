import { BrowserRouter as Router } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css"; // Import the styles
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.js";

import "./App.css";
import AppRoutes from "./AppRoutes";

function App() {
  return (
    <Router>
      <AppRoutes />
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
        toastStyle={{
          background: "#0f0f18",
          border: "1px solid rgba(255,255,255,0.08)",
          borderRadius: "12px",
          color: "#e4e4e7",
          fontSize: "13px",
          fontWeight: 500,
          boxShadow: "0 8px 32px rgba(0,0,0,0.4), 0 0 0 1px rgba(139,92,246,0.1)",
        }}
        progressStyle={{
          background: "linear-gradient(to right, #7c3aed, #6366f1)",
        }}
      />
    </Router>
  );
}

export default App;
