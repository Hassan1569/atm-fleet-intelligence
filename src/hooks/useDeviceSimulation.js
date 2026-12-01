import { useState, useEffect, useRef } from 'react';
import { getDevices } from '../services/devices.service';
import { evaluateDeviceStatus } from '../services/statusEngine.service';

export function useDeviceSimulation(intervalMs = 10000) {
  const [devices, setDevices] = useState([]);
  const [isMonitoring, setIsMonitoring] = useState(true);
  const [lastTick, setLastTick] = useState(new Date());
  
  // Use a ref to store the interval ID to prevent duplicates
  const intervalRef = useRef(null);

  const tick = async () => {
    if (!isMonitoring) return;

    const currentDevices = await getDevices();
    const now = new Date();
    
    // Evaluate all devices
    const updatedDevices = currentDevices.map(d => evaluateDeviceStatus(d, now));
    
    // Update local storage so the rest of the app sees the changes
    localStorage.setItem('mock_devices', JSON.stringify(updatedDevices));
    
    setDevices(updatedDevices);
    setLastTick(now);
  };

  useEffect(() => {
    // Initial fetch
    getDevices().then(setDevices);

    if (isMonitoring) {
      intervalRef.current = setInterval(tick, intervalMs);
    }

    // Cleanup: always clear the interval on unmount or when monitoring state changes
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isMonitoring, intervalMs]);

  return { devices, isMonitoring, setIsMonitoring, lastTick, refresh: tick };
}