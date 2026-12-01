import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import PageHeader from '../../components/layout/PageHeader';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import Tabs from '../../components/ui/Tabs';
import DeviceOverviewTab from './components/DeviceOverviewTab';
import { getDeviceById } from '../../services/devices.service';
import { ArrowLeft, Edit } from 'lucide-react';

export default function DeviceDetailPage() {
  const { deviceId } = useParams();
  const navigate = useNavigate();
  
  const [device, setDevice] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    async function fetchDevice() {
      setLoading(true);
      const data = await getDeviceById(deviceId);
      setDevice(data);
      setLoading(false);
    }
    fetchDevice();
  }, [deviceId]);

  if (loading) {
    return <div className="p-8 text-center text-text-muted">Loading device details...</div>;
  }

  if (!device) {
    return (
      <div className="p-8 text-center">
        <p className="text-status-offline font-medium mb-4">Device not found</p>
        <Button onClick={() => navigate('/devices')}>Back to Inventory</Button>
      </div>
    );
  }

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'events', label: 'Event History' },
    { id: 'incidents', label: 'Active Incidents' },
    { id: 'maintenance', label: 'Maintenance Logs' }
  ];

  return (
    <div className="space-y-6">
      <PageHeader 
        title={device.name} 
        description={`Terminal ID: ${device.terminalId}`}
        actions={
          <div className="flex gap-3">
            <Button variant="secondary" onClick={() => navigate('/devices')} className="gap-2">
              <ArrowLeft size={16} /> Back
            </Button>
            <Button className="gap-2">
              <Edit size={16} /> Edit Device
            </Button>
          </div>
        }
      />

      <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />

      <div>
        {activeTab === 'overview' && <DeviceOverviewTab device={device} />}
        
        {activeTab === 'events' && (
          <Card title="Event History">
            <p className="text-text-muted text-sm">Event log integration coming in Phase 7.</p>
          </Card>
        )}

        {activeTab === 'incidents' && (
          <Card title="Active Incidents">
            <p className="text-text-muted text-sm">Incident integration coming in Phase 8.</p>
          </Card>
        )}

        {activeTab === 'maintenance' && (
          <Card title="Maintenance Logs">
            <p className="text-text-muted text-sm">Maintenance integration coming in Phase 11.</p>
          </Card>
        )}
      </div>
    </div>
  );
}