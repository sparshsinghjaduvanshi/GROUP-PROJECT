import React from "react";
import "./Navbar.css"; // We'll style it next

function Navbar({ currentPage, setCurrentPage }) {
  const pages = ["Dashboard", "Live Detection", "Data Log", "Settings"];

  return (
    <nav className="navbar">
      <div className="navbar-logo">🌊 Microplastic Sensor</div>
      <div className="navbar-links">
        {pages.map((page) => (
          <button
            key={page}
            className={`nav-button ${currentPage === page ? "active" : ""}`}
            onClick={() => setCurrentPage(page)}
          >
            {page}
          </button>
        ))}
      </div>
    </nav>
  );
}

export default Navbar;
