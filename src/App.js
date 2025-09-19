import React, { useState, useContext, useEffect } from "react";
import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";
import LiveDetection from "./components/LiveDetection";
import DataLog from "./components/DataLog";
import Settings from "./components/Settings";
import Alerts from "./components/Alerts";
import Footer from "./components/Footer";
import { SettingsProvider, SettingsContext } from "./SettingsContext";
import "./App.css";

function AppContent({ currentPage, setCurrentPage }) {
  const { settings } = useContext(SettingsContext);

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
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <div className="page-content">{renderPage()}</div>
      <Footer />
    </div>
  );
}

function App() {
  const [currentPage, setCurrentPage] = useState("Dashboard");

  return (
    <SettingsProvider>
      <AppContent currentPage={currentPage} setCurrentPage={setCurrentPage} />
    </SettingsProvider>
  );
}

export default App;
