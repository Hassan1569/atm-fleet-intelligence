// How many minutes since last heartbeat before a state change occurs
const DEGRADED_THRESHOLD_MINS = 5;
const OFFLINE_THRESHOLD_MINS = 15;

export const evaluateDeviceStatus = (device, currentTime = new Date()) => {
  // If it's under maintenance, it stays under maintenance regardless of heartbeat
  if (device.status === 'maintenance') return device;

  const lastHb = new Date(device.lastHeartbeat).getTime();
  const now = currentTime.getTime();
  const minsSinceHb = (now - lastHb) / 1000 / 60;

  let newStatus = device.status;

  // Simulate deterministic behavior based on Terminal ID to keep it consistent
  const seed = device.terminalId.charCodeAt(device.terminalId.length - 1) % 10;
  const isSimulatedOffline = seed === 9; // 1 in 10 devices goes offline
  const isSimulatedDegraded = seed === 7 || seed === 8; // 2 in 10 go degraded

  if (isSimulatedOffline) {
    if (minsSinceHb > OFFLINE_THRESHOLD_MINS) newStatus = 'offline';
    else if (minsSinceHb > DEGRADED_THRESHOLD_MINS) newStatus = 'degraded';
  } else if (isSimulatedDegraded) {
    if (minsSinceHb > DEGRADED_THRESHOLD_MINS) newStatus = 'degraded';
    else newStatus = 'online'; // Recovered
  } else {
    newStatus = 'online'; // Healthy devices always recover
  }

  return { ...device, status: newStatus };
};