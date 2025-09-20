import React, { useContext } from "react";
import "./Navbar.css";
import { DeviceContext } from "../DeviceContext"; // import global device context

function Navbar({ currentPage, setCurrentPage }) {
  const pages = ["Dashboard", "Live Detection", "Data Log", "Settings"];
  const { deviceConnected, setDeviceConnected } = useContext(DeviceContext);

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

        {/* Device Connect/Disconnect Button */}
        <button
          className={`device-btn ${deviceConnected ? "connected" : "disconnected"}`}
          onClick={() => setDeviceConnected(!deviceConnected)}
        >
          {deviceConnected ? "Disconnect Device" : "Connect Device"}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
