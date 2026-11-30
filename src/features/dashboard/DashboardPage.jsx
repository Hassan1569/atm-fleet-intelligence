import PageHeader from '../../components/layout/PageHeader';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import DataTable from '../../components/tables/DataTable';
import StatusBadge from '../../components/ui/StatusBadge';
import MetricCard from './components/MetricCard';
import { useDashboardData } from '../../hooks/useDashboardData';
import { HardDrive, AlertTriangle, ShieldCheck, Activity } from 'lucide-react';

export default function DashboardPage() {
  const { devices, metrics, loading, error, refetch } = useDashboardData();

  const columns = [
    { header: 'Terminal ID', accessor: 'terminalId' },
    { header: 'Branch', accessor: 'branchName' },
    { header: 'Type', accessor: 'type' },
    { header: 'Status', cell: (row) => <StatusBadge status={row.status} /> },
    { header: 'Last Heartbeat', accessor: 'lastHeartbeat' }
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 bg-red-50 text-red-600 rounded-md border border-red-200">
        {error}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader 
        title="Operations Dashboard" 
        description="Overview of your fleet's health and performance."
        actions={<Button onClick={refetch}>Refresh Data</Button>}
      />

      {/* KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard 
          title="Total Fleet" 
          value={metrics.total} 
          icon={HardDrive} 
          colorClass="bg-brand/10 text-brand" 
        />
        <MetricCard 
          title="Availability" 
          value={`${metrics.availability}%`} 
          icon={ShieldCheck} 
          colorClass="bg-status-online/10 text-status-online" 
        />
        <MetricCard 
          title="Degraded" 
          value={metrics.degraded} 
          icon={Activity} 
          colorClass="bg-status-degraded/10 text-status-degraded" 
        />
        <MetricCard 
          title="Offline" 
          value={metrics.offline} 
          icon={AlertTriangle} 
          colorClass="bg-status-offline/10 text-status-offline" 
        />
      </div>

      {/* Fleet Overview Table */}
      <Card title="Fleet Snapshot">
        <DataTable 
          columns={columns} 
          data={devices.slice(0, 5)} // Show first 5 for dashboard
          keyField="id" 
        />
      </Card>
    </div>
  );
}