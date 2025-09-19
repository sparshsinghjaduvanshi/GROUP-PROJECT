import React, { useState, useRef, useContext } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts";
import Alerts from "./Alerts";
import { SettingsContext } from "../SettingsContext";
import "./LiveDetection.css";

function LiveDetection() {
  const [data, setData] = useState([]);
  const intervalRef = useRef(null);

  const { settings } = useContext(SettingsContext);

  const startDetection = () => {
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

  // Determine colors based on theme
  const isDark = settings.theme === "Dark";
  const lineColor = isDark ? "#90e0ef" : "#0077b6";
  const gridColor = isDark ? "#333" : "#ccc";
  const axisColor = isDark ? "#f5f5f5" : "#000";
  const tooltipBg = isDark ? "#2c2c2c" : "#fff";
  const tooltipColor = isDark ? "#f5f5f5" : "#000";

  return (
    <div className="live-detection">
      <h2>Live Detection</h2>

      <Alerts count={latestCount} threshold={settings.alertThreshold} />

      <div className="chart-container">
        <LineChart
          width={800}
          height={400}
          data={data}
          margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
        >
          <CartesianGrid stroke={gridColor} strokeDasharray="3 3" />
          <XAxis dataKey="time" stroke={axisColor} />
          <YAxis stroke={axisColor} />
          <Tooltip contentStyle={{ backgroundColor: tooltipBg, color: tooltipColor }} />
          <Legend />
          <Line type="monotone" dataKey="count" stroke={lineColor} activeDot={{ r: 8 }} />
        </LineChart>
      </div>

      <div className="buttons">
        <button onClick={startDetection}>Start</button>
        <button onClick={stopDetection}>Stop</button>
      </div>
    </div>
  );
}

export default LiveDetection;
