import { useState, useEffect, useCallback } from 'react';
import { getDevices } from '../services/devices.service';

export function useDashboardData() {
  const [devices, setDevices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchDevices = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getDevices();
      setDevices(data);
    } catch (err) {
      setError('Failed to load dashboard data.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDevices();
  }, [fetchDevices]);

  // Calculate KPIs dynamically from the data
  const metrics = {
    total: devices.length,
    online: devices.filter(d => d.status === 'online').length,
    offline: devices.filter(d => d.status === 'offline').length,
    degraded: devices.filter(d => d.status === 'degraded').length,
    maintenance: devices.filter(d => d.status === 'maintenance').length,
    availability: devices.length > 0 
      ? (((devices.length - devices.filter(d => d.status === 'offline').length) / devices.length) * 100).toFixed(1) 
      : '0.0'
  };

  return { devices, metrics, loading, error, refetch: fetchDevices };
}