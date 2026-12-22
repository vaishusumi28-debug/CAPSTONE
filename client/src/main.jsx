import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
    <footer style={{
      backgroundColor: "#3b1830",
      color: "white",
      textAlign: "center",
      padding: "20px",
      marginTop: "30px"
    }}>
      <p>© 2026 Vaishnavi. All rights reserved.</p>
      <p>SHE RISE - Women Support & Awareness Portal</p>
    </footer>
  </React.StrictMode>
);