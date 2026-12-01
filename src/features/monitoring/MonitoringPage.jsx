import PageHeader from '../../components/layout/PageHeader';
import Card from '../../components/ui/Card';
import DataTable from '../../components/tables/DataTable';
import StatusBadge from '../../components/ui/StatusBadge';
import Button from '../../components/ui/Button';
import { useDeviceSimulation } from '../../hooks/useDeviceSimulation';
import { Play, Pause, RefreshCw } from 'lucide-react';

export default function MonitoringPage() {
  const { devices, isMonitoring, setIsMonitoring, lastTick, refresh } = useDeviceSimulation(5000); // Tick every 5 seconds

  const columns = [
    { header: 'Terminal ID', accessor: 'terminalId' },
    { header: 'Branch', accessor: 'branchName' },
    { 
      header: 'Heartbeat', 
      cell: (row) => <span className="font-mono text-xs">{new Date(row.lastHeartbeat).toLocaleTimeString()}</span> 
    },
    { 
      header: 'Status', 
      cell: (row) => (
        <div className="flex items-center gap-2">
          <StatusBadge status={row.status} />
          {row.status === 'offline' && <span className="flex h-2 w-2 rounded-full bg-status-offline animate-pulse"></span>}
        </div>
      ) 
    }
  ];

  return (
    <div className="space-y-6">
      <PageHeader 
        title="Live Fleet Monitoring" 
        description={`Simulating real-time heartbeats. Last tick: ${lastTick.toLocaleTimeString()}`}
        actions={
          <div className="flex gap-2">
            <Button 
              variant={isMonitoring ? "secondary" : "primary"} 
              onClick={() => setIsMonitoring(!isMonitoring)}
              className="gap-2 w-32"
            >
              {isMonitoring ? <><Pause size={16}/> Pause</> : <><Play size={16}/> Resume</>}
            </Button>
            <Button variant="secondary" onClick={refresh} className="gap-2">
              <RefreshCw size={16} /> Force Tick
            </Button>
          </div>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card title="Simulation Info" className="md:col-span-1">
          <ul className="space-y-4 text-sm text-text-main">
            <li className="flex justify-between border-b border-border pb-2">
              <span className="text-text-muted">Interval</span>
              <span className="font-medium">5 Seconds</span>
            </li>
            <li className="flex justify-between border-b border-border pb-2">
              <span className="text-text-muted">Engine Status</span>
              <span className={`font-medium ${isMonitoring ? 'text-status-online' : 'text-status-degraded'}`}>
                {isMonitoring ? 'Active' : 'Paused'}
              </span>
            </li>
            <li className="flex justify-between pb-2">
              <span className="text-text-muted">Total Devices</span>
              <span className="font-medium">{devices.length}</span>
            </li>
          </ul>
        </Card>

        <Card title="Heartbeat Log" className="md:col-span-2">
          <DataTable columns={columns} data={devices} keyField="id" />
        </Card>
      </div>
    </div>
  );
}