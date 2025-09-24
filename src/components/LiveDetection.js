import React, { useState, useRef, useContext, useEffect } from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { SettingsContext } from "../SettingsContext";
import { DeviceContext } from "../DeviceContext";
import "./LiveDetection.css";

function LiveDetection() {
  const [data, setData] = useState([]);
  const intervalRef = useRef(null);
  const timerRef = useRef(null);
  const { settings } = useContext(SettingsContext);
  const { deviceConnected } = useContext(DeviceContext);

  const [latestCount, setLatestCount] = useState(0);
  const [prevCount, setPrevCount] = useState(0);
  const [alertActive, setAlertActive] = useState(false);
  const [scanActive, setScanActive] = useState(false);
  const [scanTime, setScanTime] = useState(settings.scanDuration || 30);

  // Modal state
  const [showModal, setShowModal] = useState(false);
  const [scanDetails, setScanDetails] = useState({
    operator: "",
    waterType: "",
  });

  const [currentScanInfo, setCurrentScanInfo] = useState({
    readingId: "N/A",
    operator: "N/A",
    waterType: "N/A",
    particleSize: "10-50 μm", // machine-provided
    location: "Site A",       // machine-provided
    capturedAt: "N/A",
  });

  const [scanReady, setScanReady] = useState(false); // whether a new scan entry is saved

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setScanDetails((prev) => ({ ...prev, [name]: value }));
  };

  const handleSaveScan = () => {
    if (!scanDetails.operator || !scanDetails.waterType) {
      alert("Please enter Operator and Water Type.");
      return;
    }

    const timestamp = new Date().toLocaleString();
    setCurrentScanInfo({
      readingId: Math.floor(Math.random() * 1000),
      operator: scanDetails.operator,
      waterType: scanDetails.waterType,
      particleSize: "10-50 μm", // machine-provided
      location: "Site A",       // machine-provided
      capturedAt: timestamp,
    });

    setScanDetails({ operator: "", waterType: "" });
    setShowModal(false);
    setScanReady(true); // Start button enabled
  };

  // Start Detection
  const startDetection = () => {
    if (!deviceConnected) {
      alert("⚠️ Device is not connected!");
      return;
    }
    if (intervalRef.current) return;

    setScanActive(true);
    setScanTime(settings.scanDuration || 30);

    intervalRef.current = setInterval(() => {
      const newPoint = {
        time: new Date().toLocaleTimeString(),
        count: Math.floor(Math.random() * 50),
      };
      setData((prevData) => [...prevData.slice(-9), newPoint]);
    }, 1000 * settings.sampleRate);

    timerRef.current = setInterval(() => {
      setScanTime((prev) => {
        if (prev <= 1) {
          stopDetection("Scan completed!");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const stopDetection = (message) => {
    clearInterval(intervalRef.current);
    clearInterval(timerRef.current);
    intervalRef.current = null;
    timerRef.current = null;
    setScanActive(false);

    if (message) alert(message);
  };

  useEffect(() => {
    if (data.length === 0) return;
    const latest = data[data.length - 1].count;
    setPrevCount(latestCount);
    setLatestCount(latest);
    if (latest > settings.alertThreshold) {
      setAlertActive(true);
      const timer = setTimeout(() => setAlertActive(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [data]);

  useEffect(() => {
    if (!deviceConnected && scanActive) {
      stopDetection("Device disconnected. Scan incomplete.");
    }
  }, [deviceConnected]);

  const totalSamples = data.length;
  const maxCount = data.length ? Math.max(...data.map((d) => d.count)) : 0;
  const minCount = data.length ? Math.min(...data.map((d) => d.count)) : 0;
  const avgCount = data.length ? Math.floor(data.reduce((sum, d) => sum + d.count, 0) / data.length) : 0;
  const delta = latestCount - prevCount;

  return (
    <div className="live-detection">
      <h2>Live Detection</h2>

      <button className="new-scan-btn" onClick={() => setShowModal(true)}>
        + New Scan
      </button>

      {showModal && (
        <div className="modal-backdrop">
          <div className="modal">
            <h3>Enter New Scan Details</h3>
            <div className="modal-form">
              <input
                type="text"
                name="operator"
                placeholder="Operator"
                value={scanDetails.operator}
                onChange={handleInputChange}
              />
              <select
                name="waterType"
                value={scanDetails.waterType}
                onChange={handleInputChange}
              >
                <option value="">Select Water Type</option>
                <option value="River">River</option>
                <option value="Lake">Lake</option>
                <option value="Tap">Tap</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div className="modal-actions">
              <button onClick={handleSaveScan}>Save</button>
              <button onClick={() => setShowModal(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      <div className={`live-count ${alertActive ? "alert" : ""}`}>
        <span className="count-number">{latestCount}</span>
        <span className={`delta ${delta > 0 ? "up" : delta < 0 ? "down" : ""}`}>
          {delta > 0 ? `↑${delta}` : delta < 0 ? `↓${Math.abs(delta)}` : ""}
        </span>
      </div>

      <div className="live-content">
        <div className="chart-wrapper">
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={data}>
              <XAxis dataKey="time" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="count" stroke="#00f5d4" strokeWidth={2} activeDot={{ r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="stats-controls">
          <div className="session-stats">
            <h3>Session Stats</h3>
            <p>Total Samples: {totalSamples}</p>
            <p>Max Count: {maxCount}</p>
            <p>Min Count: {minCount}</p>
            <p>Average: {avgCount}</p>
            <p>Time Remaining: {scanActive ? `${scanTime}s` : "Idle"}</p>
          </div>
          <div className="controls">
            <button onClick={startDetection} disabled={!scanReady || scanActive}>
              Start
            </button>
            <button onClick={() => stopDetection("Scan stopped.")} disabled={!scanActive}>
              Stop
            </button>
          </div>
        </div>
      </div>

      <div className="current-scan-card">
        <h3>Current Scan Info</h3>
        <p><strong>Reading ID:</strong> {currentScanInfo.readingId}</p>
        <p><strong>Operator:</strong> {currentScanInfo.operator}</p>
        <p><strong>Water Type:</strong> {currentScanInfo.waterType}</p>
        <p><strong>Particle Size:</strong> {currentScanInfo.particleSize}</p>
        <p><strong>Location:</strong> {currentScanInfo.location}</p>
        <p><strong>Captured At:</strong> {currentScanInfo.capturedAt}</p>
      </div>
    </div>
  );
}

export default LiveDetection;
