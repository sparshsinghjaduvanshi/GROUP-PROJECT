import React, { useState, useContext } from "react";
import { DeviceContext } from "../DeviceContext";
import "./Dashboard.css";

function Dashboard() {
  const { deviceConnected } = useContext(DeviceContext);

  const [sampleData, setSampleData] = useState({
    currentCount: 0,
    particleSize: "0–0 μm",
    averageToday: 0,
  });
  const [loading, setLoading] = useState(false);
  const [showWarning, setShowWarning] = useState(false);

  const captureSample = () => {
    if (!deviceConnected) {
      // Show alert and inline warning
      alert("⚠️ Device is not connected!");
      setShowWarning(true);
      setTimeout(() => setShowWarning(false), 3000); // hide after 3s
      return;
    }

    setShowWarning(false);
    setLoading(true);

    setTimeout(() => {
      const newCount = Math.floor(Math.random() * 50);
      const newSize = `${Math.floor(Math.random() * 50)}–${Math.floor(Math.random() * 100)} μm`;
      const newAverage = Math.floor((sampleData.averageToday + newCount) / 2);

      setSampleData({
        currentCount: newCount,
        particleSize: newSize,
        averageToday: newAverage,
      });
      setLoading(false);
    }, 800);
  };

  const getCountColor = (count) => {
    if (count < 15) return "green";
    if (count < 30) return "orange";
    return "red";
  };

  return (
    <div className="dashboard">
      <h2>Dashboard</h2>

      <div className="controls">
        <button
          className="capture-btn"
          onClick={captureSample}
          disabled={loading} // only disable while capturing
        >
          {loading ? "Capturing..." : "Capture Sample"}
        </button>
      </div>

      {/* Inline warning */}
      {showWarning && <p className="warning">⚠️ Device is not connected!</p>}

      <div className="cards">
        <div className="card">
          <h3>Current Microplastic Count</h3>
          <p style={{ color: getCountColor(sampleData.currentCount), fontWeight: "bold" }}>
            {sampleData.currentCount}
          </p>
        </div>
        <div className="card">
          <h3>Last Detected Particle Size</h3>
          <p>{sampleData.particleSize}</p>
        </div>
        <div className="card">
          <h3>Average Count Today</h3>
          <p>{sampleData.averageToday}</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
