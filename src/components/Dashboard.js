import React, { useState, useContext, useEffect } from "react";
import { DeviceContext } from "../DeviceContext";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";
import { FaMicroscope, FaDotCircle, FaChartLine, FaPlug, FaClock, FaLayerGroup } from "react-icons/fa";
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
  const [history, setHistory] = useState([]);

  const [animatedCount, setAnimatedCount] = useState(0);
  const [animatedAverage, setAnimatedAverage] = useState(0);

  // Animate numbers
  useEffect(() => {
    let start = animatedCount;
    let end = sampleData.currentCount;
    if (start !== end) {
      const increment = (end - start) / 10;
      const interval = setInterval(() => {
        start += increment;
        if ((increment > 0 && start >= end) || (increment < 0 && start <= end)) {
          start = end;
          clearInterval(interval);
        }
        setAnimatedCount(Math.floor(start));
      }, 30);
      return () => clearInterval(interval);
    }
  }, [sampleData.currentCount]);

  useEffect(() => {
    let start = animatedAverage;
    let end = sampleData.averageToday;
    if (start !== end) {
      const increment = (end - start) / 10;
      const interval = setInterval(() => {
        start += increment;
        if ((increment > 0 && start >= end) || (increment < 0 && start <= end)) {
          start = end;
          clearInterval(interval);
        }
        setAnimatedAverage(Math.floor(start));
      }, 30);
      return () => clearInterval(interval);
    }
  }, [sampleData.averageToday]);

  const captureSample = () => {
    if (!deviceConnected) {
      setShowWarning(true);
      setTimeout(() => setShowWarning(false), 3000);
      return;
    }
    setShowWarning(false);
    setLoading(true);

    setTimeout(() => {
      const newCount = Math.floor(Math.random() * 50);
      const newSize = `${Math.floor(Math.random() * 50)}–${Math.floor(Math.random() * 100)} μm`;
      const newAverage = Math.floor((sampleData.averageToday + newCount) / 2);

      const newEntry = {
        count: newCount,
        average: newAverage,
        particleSize: newSize,
        time: new Date().toLocaleTimeString(),
      };

      setHistory((prev) => [newEntry, ...prev.slice(0, 4)]); // Keep last 5 captures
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
    <div className="dashboard-container">
      <div className="dashboard">
        <h2>Dashboard</h2>

        <div className="controls">
          <button className="capture-btn" onClick={captureSample} disabled={loading}>
            {loading ? "Capturing..." : "Capture Sample"}
          </button>
        </div>

        {showWarning && <p className="warning">⚠️ Device is not connected!</p>}

        {/* Main Cards */}
        <div className="cards">
          <div className="card">
            <h3><FaPlug /> Device Status</h3>
            <p className={deviceConnected ? "device-connected" : "device-disconnected"}>
              {deviceConnected ? "Connected" : "Disconnected"}
            </p>
          </div>
          <div className="card">
            <h3><FaMicroscope /> Current Microplastic Count</h3>
            <p style={{ color: getCountColor(sampleData.currentCount), fontWeight: "bold" }}>{animatedCount}</p>
          </div>
          <div className="card">
            <h3><FaDotCircle /> Last Detected Particle Size</h3>
            <p>{sampleData.particleSize}</p>
          </div>
          <div className="card">
            <h3><FaChartLine /> Average Count Today</h3>
            <p>{animatedAverage}</p>
          </div>
          <div className="card">
            <h3><FaClock /> Last Capture</h3>
            <p>{history.length > 0 ? history[0].time : "No captures yet"}</p>
          </div>
          <div className="card">
            <h3><FaLayerGroup /> Total Samples</h3>
            <p>{history.length}</p>
          </div>
        </div>

        {/* Chart + Last Capture Side by Side */}
        <div className="chart-history-wrapper">
          <div className="mini-chart">
            <h4>Recent Captures</h4>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={[...history].reverse()} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                <XAxis dataKey="time" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="count" stroke="#00b4d8" strokeWidth={2} name="Count" />
                <Line type="monotone" dataKey="average" stroke="#ff6b6b" strokeWidth={2} name="Average Today" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="mini-chart">
            <h4>Particle Size Distribution</h4>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={history.map(h => ({ size: h.particleSize, count: h.count }))}>
                <XAxis dataKey="size" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="#00b4d8" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="history-list">
            <h4>Last Captures</h4>
            <ul>
              {history.map((entry, index) => (
                <li key={index}>
                  <strong>{entry.time}</strong> — Count: {entry.count}, Average: {entry.average}, Size: {entry.particleSize}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
