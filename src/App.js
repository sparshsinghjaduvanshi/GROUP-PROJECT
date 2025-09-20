import React, { useState, useContext, useEffect } from "react";
import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";
import LiveDetection from "./components/LiveDetection";
import DataLog from "./components/DataLog";
import Settings from "./components/Settings";
import Alerts from "./components/Alerts";
import Footer from "./components/Footer";
import { SettingsProvider, SettingsContext } from "./SettingsContext";
import { DeviceProvider, DeviceContext } from "./DeviceContext"; // <- new
import "./App.css";

// AppContent now has access to DeviceContext
function AppContent({ currentPage, setCurrentPage }) {
  const { settings } = useContext(SettingsContext);
  const { deviceConnected, setDeviceConnected } = useContext(DeviceContext);

  // Apply theme to body
  useEffect(() => {
    document.body.className = settings.theme === "Dark" ? "dark-mode" : "light-mode";
  }, [settings.theme]);

  const renderPage = () => {
    switch (currentPage) {
      case "Dashboard":
        return <Dashboard />;
      case "Live Detection":
        return <LiveDetection />;
      case "Data Log":
        return <DataLog />;
      case "Alerts":
        return <Alerts />;
      case "Settings":
        return <Settings />;
      default:
        return <h2>Dashboard Page</h2>;
    }
  };

  return (
    <div className="App">
      {/* Navbar now gets access to global device status */}
      <Navbar
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        deviceConnected={deviceConnected}
        setDeviceConnected={setDeviceConnected} // button toggle
      />

      {/* Device status indicator at top of content (optional) */}
      <div style={{ margin: "10px 0", textAlign: "center" }}>
        <span
          style={{
            fontWeight: "bold",
            color: deviceConnected ? "#00ff94" : "#ff3f3f",
          }}
        >
          {deviceConnected ? "Device Connected ✅" : "Device Not Connected ❌"}
        </span>
      </div>

      <div className="page-content">{renderPage()}</div>
      <Footer />
    </div>
  );
}

function App() {
  const [currentPage, setCurrentPage] = useState("Dashboard");

  return (
    <SettingsProvider>
      <DeviceProvider>
        <AppContent currentPage={currentPage} setCurrentPage={setCurrentPage} />
      </DeviceProvider>
    </SettingsProvider>
  );
}

export default App;
