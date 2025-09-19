import React, { useState } from "react";
import "./Dashboard.css";

function Dashboard() {
  const [sampleData, setSampleData] = useState({
    currentCount: 0,
    particleSize: "0–0 μm",
    averageToday: 0,
  });

  const captureSample = () => {
    const newCount = Math.floor(Math.random() * 50); // Simulate microplastic count
    const newSize = `${Math.floor(Math.random() * 50)}–${Math.floor(Math.random() * 100)} μm`;
    const newAverage = Math.floor((sampleData.averageToday + newCount) / 2);

    setSampleData({
      currentCount: newCount,
      particleSize: newSize,
      averageToday: newAverage,
    });
  };

  return (
    <div className="dashboard">
      <h2>Dashboard</h2>
      <div className="cards">
        <div className="card">
          <h3>Current Microplastic Count</h3>
          <p>{sampleData.currentCount}</p>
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
      <button className="capture-btn" onClick={captureSample}>
        Capture Sample
      </button>
    </div>
  );
}

export default Dashboard;
