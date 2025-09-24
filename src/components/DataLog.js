import React, { useState, useContext } from "react";
import { SettingsContext } from "../SettingsContext";
import "./DataLog.css";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

function DataLog() {
  const { settings } = useContext(SettingsContext);

  const [log, setLog] = useState([
    {
      time: "10:00:00",
      collector: "John Doe",
      waterType: "River",
      count: 12,
      particleSize: "10–30 μm",
      particleType: "Microplastic",
    },
    {
      time: "10:05:00",
      collector: "Alice",
      waterType: "Lake",
      count: 25,
      particleSize: "20–40 μm",
      particleType: "Plastic Fragment",
    },
  ]);

  // Export CSV
  const exportCSV = () => {
    const headers = ["Time", "Collector", "Water Type", "Count", "Particle Size", "Particle Type"];
    const rows = log.map((row) => [
      row.time,
      row.collector,
      row.waterType,
      row.count,
      row.particleSize,
      row.particleType,
    ]);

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

  // Export JSON
  const exportJSON = () => {
    const dataStr = JSON.stringify(log, null, 2);
    const blob = new Blob([dataStr], { type: "application/json" });
    saveAs(blob, "microplastic_data_log.json");
  };

  // Export Excel
  const exportExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(log);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "DataLog");
    const excelBuffer = XLSX.write(workbook, { bookType: "xlsx", type: "array" });
    const blob = new Blob([excelBuffer], { type: "application/octet-stream" });
    saveAs(blob, "microplastic_data_log.xlsx");
  };

  return (
    <div className={`data-log ${settings.theme === "Dark" ? "dark-mode" : "light-mode"}`}>
      <h2>Data Log</h2>

      {/* Export Buttons */}
      <div className="export-buttons">
        <button className="export-btn" onClick={exportCSV}>Export CSV</button>
        <button className="export-btn" onClick={exportJSON}>Export JSON</button>
        <button className="export-btn" onClick={exportExcel}>Export Excel</button>
      </div>

      {/* Table */}
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Time</th>
              <th>Collector</th>
              <th>Water Type</th>
              <th>Count</th>
              <th>Particle Size</th>
              <th>Particle Type</th>
            </tr>
          </thead>
          <tbody>
            {log.map((entry, index) => (
              <tr key={index}>
                <td>{entry.time}</td>
                <td>{entry.collector}</td>
                <td>{entry.waterType}</td>
                <td>{entry.count}</td>
                <td>{entry.particleSize}</td>
                <td>{entry.particleType}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default DataLog;
