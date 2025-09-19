import React from "react";
import "./Alerts.css";

function Alerts({ count, threshold }) {
  if (count > threshold) {
    return (
      <div className="alert">
        ⚠️ High microplastic count detected: <b>{count}</b> particles/ml (Threshold: {threshold})
      </div>
    );
  }
  return null;
}

export default Alerts;
