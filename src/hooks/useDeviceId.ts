import { useEffect, useState } from "react";

const DEVICE_ID_KEY = "sc-builder-device-id";

export const getDeviceId = () => {
  let deviceId = localStorage.getItem(DEVICE_ID_KEY) || "";
  if (!deviceId) {
    deviceId = `${Date.now()}-${Math.random().toString(36).substring(2, 15)}`;
    // Store the device ID in localStorage
    localStorage.setItem(DEVICE_ID_KEY, deviceId);
  }
  return deviceId;
};

const useDeviceId = () => {
  const [deviceId, setDeviceId] = useState("");

  useEffect(() => {
    setDeviceId(getDeviceId());
  }, []);

  return deviceId;
};

export default useDeviceId;
