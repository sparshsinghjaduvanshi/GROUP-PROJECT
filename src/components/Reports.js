import React, { useState } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts";
import "./Reports.css";

function Reports() {
  const [reportData, setReportData] = useState([
    { date: "2025-09-15", detections: 12 },
    { date: "2025-09-16", detections: 18 },
    { date: "2025-09-17", detections: 7 },
    { date: "2025-09-18", detections: 22 },
  ]);

  const downloadCSV = () => {
    const csv = reportData.map((row) => `${row.date},${row.detections}`).join("\n");
    const blob = new Blob([`Date,Detections\n${csv}`], { type: "text/csv" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "report.csv";
    link.click();
  };

  return (
    <div className="reports">
      <h2>Reports</h2>

      {/* Chart Section */}
      <div className="chart-container">
        <BarChart
          width={700}
          height={400}
          data={reportData}
          margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="detections" fill="#ff6b6b" />
        </BarChart>
      </div>

      {/* Table Section */}
      <table className="report-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Detections</th>
          </tr>
        </thead>
        <tbody>
          {reportData.map((row, index) => (
            <tr key={index}>
              <td>{row.date}</td>
              <td>{row.detections}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <button onClick={downloadCSV}>Download CSV</button>
    </div>
  );
}

export default Reports;
