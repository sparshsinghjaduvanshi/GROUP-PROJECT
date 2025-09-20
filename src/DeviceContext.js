import { createContext, useState } from "react";

export const DeviceContext = createContext();

export const DeviceProvider = ({ children }) => {
  const [deviceConnected, setDeviceConnected] = useState(true);

  return (
    <DeviceContext.Provider value={{ deviceConnected, setDeviceConnected }}>
      {children}
    </DeviceContext.Provider>
  );
};
