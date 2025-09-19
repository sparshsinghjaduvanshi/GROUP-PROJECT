import React, { createContext, useState } from "react";

// Create the context
export const SettingsContext = createContext();

// Create provider component
export const SettingsProvider = ({ children }) => {
  const [settings, setSettings] = useState({
    connection: "USB",
    sampleRate: 1,
    alertThreshold: 30,
    theme: "Light",
  });

  return (
    <SettingsContext.Provider value={{ settings, setSettings }}>
      {children}
    </SettingsContext.Provider>
  );
};
