import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} Microplastic Sensor App | Ministry of Earth Sciences</p>
      <p>Version 1.0.0</p>
    </footer>
  );
}

export default Footer;
