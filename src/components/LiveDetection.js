import React, { useState, useRef, useContext } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts";
import Alerts from "./Alerts";
import { SettingsContext } from "../SettingsContext";
import { DeviceContext } from "../DeviceContext";
import "./LiveDetection.css";

function LiveDetection() {
  const [data, setData] = useState([]);
  const intervalRef = useRef(null);
  const { settings } = useContext(SettingsContext);
  const { deviceConnected } = useContext(DeviceContext);

  const startDetection = () => {
    if (!deviceConnected) {
      alert("⚠️ Device is not connected!");
      return;
    }
    if (intervalRef.current) return;

    intervalRef.current = setInterval(() => {
      const newPoint = {
        time: new Date().toLocaleTimeString(),
        count: Math.floor(Math.random() * 50),
      };
      setData((prevData) => [...prevData.slice(-9), newPoint]);
    }, 1000 * settings.sampleRate);
  };

  const stopDetection = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
  };

  const latestCount = data.length > 0 ? data[data.length - 1].count : 0;

  const isDark = settings.theme === "Dark";
  const lineColor = isDark ? "#90e0ef" : "#0077b6";
  const gridColor = isDark ? "#333" : "#ccc";
  const axisColor = isDark ? "#f5f5f5" : "#000";
  const tooltipBg = isDark ? "#2c2c2c" : "#fff";
  const tooltipColor = isDark ? "#f5f5f5" : "#000";

  return (
    <div className="live-detection">
      <h2>Live Detection</h2>

      <div className="live-detection-content">
        {/* Left Column: Chart */}
        <div className="chart-column">
          <div className="chart-container">
            <LineChart
              width={500}
              height={300}
              data={data}
              margin={{ top: 20, right: 20, left: 20, bottom: 20 }}
            >
              <CartesianGrid stroke={gridColor} strokeDasharray="3 3" />
              <XAxis dataKey="time" stroke={axisColor} />
              <YAxis stroke={axisColor} />
              <Tooltip contentStyle={{ backgroundColor: tooltipBg, color: tooltipColor }} />
              <Legend />
              <Line type="monotone" dataKey="count" stroke={lineColor} activeDot={{ r: 6 }} />
            </LineChart>
          </div>
        </div>

        {/* Right Column: Alerts / Controls / Extra Info */}
        <div className="info-column">
          <Alerts count={latestCount} threshold={settings.alertThreshold} />
          <div className="buttons">
            <button onClick={startDetection}>Start</button>
            <button onClick={stopDetection}>Stop</button>
          </div>
          {/* Add more chart-related info here if needed */}
        </div>
      </div>
    </div>
  );
}

export default LiveDetection;
