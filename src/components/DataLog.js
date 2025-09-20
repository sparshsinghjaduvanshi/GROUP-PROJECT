import React, { useState, useContext } from "react";
import { SettingsContext } from "../SettingsContext";
import "./DataLog.css";

function DataLog() {
  const { settings } = useContext(SettingsContext);
  const [log, setLog] = useState([
    { time: "10:00:00", count: 12, particleSize: "10–30 μm", polymer: "Polyethylene" },
    { time: "10:05:00", count: 25, particleSize: "20–40 μm", polymer: "Polypropylene" },
  ]);

  const exportCSV = () => {
    const headers = ["Time", "Count", "Particle Size", "Polymer Type"];
    const rows = log.map((row) => [row.time, row.count, row.particleSize, row.polymer]);

    let csvContent = "data:text/csv;charset=utf-8," + headers.join(",") + "\n";
    rows.forEach((rowArray) => {
      csvContent += rowArray.join(",") + "\n";
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "microplastic_data_log.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className={`data-log ${settings.theme === "Dark" ? "dark-mode" : "light-mode"}`}>
      <h2>Data Log</h2>
      <button className="export-btn" onClick={exportCSV}>
        Export as CSV
      </button>
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Time</th>
              <th>Count</th>
              <th>Particle Size</th>
              <th>Polymer Type</th>
            </tr>
          </thead>
          <tbody>
            {log.map((entry, index) => (
              <tr key={index}>
                <td>{entry.time}</td>
                <td>{entry.count}</td>
                <td>{entry.particleSize}</td>
                <td>{entry.polymer}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default DataLog;
