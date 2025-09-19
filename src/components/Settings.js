import React, { useContext } from "react";
import { SettingsContext } from "../SettingsContext";
import "./Settings.css";

function Settings() {
  const { settings, setSettings } = useContext(SettingsContext);

  const handleSave = () => {
    alert(`Settings Saved:
Connection: ${settings.connection}
Sample Rate: ${settings.sampleRate}s
Alert Threshold: ${settings.alertThreshold}
Theme: ${settings.theme}`);
  };

  return (
    <div className="settings">
      <h2>Settings</h2>

      <div className="setting-item">
        <label>Sensor Connection:</label>
        <select
          value={settings.connection}
          onChange={(e) => setSettings({ ...settings, connection: e.target.value })}
        >
          <option value="USB">USB</option>
          <option value="Serial">Serial</option>
          <option value="Bluetooth">Bluetooth</option>
        </select>
      </div>

      <div className="setting-item">
        <label>Sample Rate (seconds):</label>
        <input
          type="number"
          min="1"
          max="60"
          value={settings.sampleRate}
          onChange={(e) => setSettings({ ...settings, sampleRate: Number(e.target.value) })}
        />
      </div>

      <div className="setting-item">
        <label>Alert Threshold:</label>
        <input
          type="number"
          min="1"
          max="100"
          value={settings.alertThreshold}
          onChange={(e) => setSettings({ ...settings, alertThreshold: Number(e.target.value) })}
        />
      </div>

      <div className="setting-item">
        <label>Theme:</label>
        <select
          value={settings.theme}
          onChange={(e) => setSettings({ ...settings, theme: e.target.value })}
        >
          <option value="Light">Light</option>
          <option value="Dark">Dark</option>
        </select>
      </div>

      <button className="save-btn" onClick={handleSave}>
        Save Settings
      </button>
    </div>
  );
}

export default Settings;
