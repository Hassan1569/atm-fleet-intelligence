import { mockRequest } from './mock/mockStorage';
import devicesData from '../data/fixtures/devices.json';
import branchesData from '../data/fixtures/branches.json';

// Using LocalStorage to allow modifications to persist across refreshes
const getLocalData = (key, initialData) => {
  const stored = localStorage.getItem(key);
  if (stored) return JSON.parse(stored);
  localStorage.setItem(key, JSON.stringify(initialData));
  return initialData;
};

export const getDevices = async () => {
  const devices = getLocalData('mock_devices', devicesData);
  const branches = getLocalData('mock_branches', branchesData);
  
  // "Join" the branch data to the device data to simulate a database join
  const enrichedDevices = devices.map(device => {
    const branch = branches.find(b => b.id === device.branchId);
    return { ...device, branchName: branch ? branch.name : 'Unknown Branch' };
  });

  return mockRequest(enrichedDevices);
};

export const getDeviceById = async (id) => {
  const devices = getLocalData('mock_devices', devicesData);
  const branches = getLocalData('mock_branches', branchesData);
  const device = devices.find(d => d.id === id);
  if (!device) return mockRequest(null);
  
  const branch = branches.find(b => b.id === device.branchId);
  return mockRequest({ ...device, branchName: branch ? branch.name : 'Unknown Branch' });
};

export const createDevice = async (deviceData) => {
  const devices = getLocalData('mock_devices', devicesData);
  
  const newDevice = {
    ...deviceData,
    id: `DEV-${Math.floor(Math.random() * 9000) + 1000}`, // Fake ID generator
    lastHeartbeat: new Date().toISOString(),
    maintenanceStatus: 'none',
    installationDate: new Date().toISOString().split('T')[0]
  };

  const updatedDevices = [newDevice, ...devices];
  localStorage.setItem('mock_devices', JSON.stringify(updatedDevices));
  
  return mockRequest(newDevice);
};


export const updateDevice = async (id, updates) => {
  const devices = getLocalData('mock_devices', devicesData);
  const index = devices.findIndex(d => d.id === id);
  
  if (index === -1) return mockRequest(null);

  devices[index] = { ...devices[index], ...updates };
  localStorage.setItem('mock_devices', JSON.stringify(devices));
  
  return mockRequest(devices[index]);
};