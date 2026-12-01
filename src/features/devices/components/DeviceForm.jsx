import { useState } from 'react';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';

export default function DeviceForm({ initialData, onSubmit, onCancel }) {
  const [formData, setFormData] = useState(initialData || {
    terminalId: '',
    name: '',
    type: 'ATM',
    ipAddress: '',
    branchId: 'BR-101',
    status: 'online',
    softwareVersion: 'v1.0.0'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-text-main mb-1">Terminal ID</label>
          <Input name="terminalId" value={formData.terminalId} onChange={handleChange} required />
        </div>
        <div>
          <label className="block text-sm font-medium text-text-main mb-1">Device Name</label>
          <Input name="name" value={formData.name} onChange={handleChange} required />
        </div>
        <div>
          <label className="block text-sm font-medium text-text-main mb-1">Type</label>
          <Select name="type" value={formData.type} onChange={handleChange}>
            <option value="ATM">ATM</option>
            <option value="CDM">CDM</option>
            <option value="STM">STM</option>
          </Select>
        </div>
        <div>
          <label className="block text-sm font-medium text-text-main mb-1">IP Address</label>
          <Input name="ipAddress" value={formData.ipAddress} onChange={handleChange} required />
        </div>
        <div>
          <label className="block text-sm font-medium text-text-main mb-1">Branch</label>
          <Select name="branchId" value={formData.branchId} onChange={handleChange}>
            <option value="BR-101">Manhattan Main</option>
            <option value="BR-201">Chicago Loop</option>
            <option value="BR-301">Hollywood</option>
          </Select>
        </div>
        <div>
          <label className="block text-sm font-medium text-text-main mb-1">Status</label>
          <Select name="status" value={formData.status} onChange={handleChange}>
            <option value="online">Online</option>
            <option value="offline">Offline</option>
            <option value="degraded">Degraded</option>
            <option value="maintenance">Maintenance</option>
          </Select>
        </div>
      </div>
      
      <div className="flex justify-end gap-3 pt-4 border-t border-border mt-6">
        <Button type="button" variant="secondary" onClick={onCancel}>Cancel</Button>
        <Button type="submit">Save Device</Button>
      </div>
    </form>
  );
}