import PageHeader from '../../components/layout/PageHeader';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import StatusBadge from '../../components/ui/StatusBadge';
import DataTable from '../../components/tables/DataTable';

const mockData = [
  { id: 'ATM-001', location: 'Main Branch', status: 'online' },
  { id: 'ATM-002', location: 'City Mall', status: 'degraded' },
  { id: 'CDM-043', location: 'Airport', status: 'offline' },
];

export default function DashboardPage() {
  const columns = [
    { header: 'Terminal ID', accessor: 'id' },
    { header: 'Location', accessor: 'location' },
    { header: 'Status', cell: (row) => <StatusBadge status={row.status} /> },
    { header: 'Action', cell: () => <Button size="sm" variant="secondary">View</Button> }
  ];

  return (
    <div className="space-y-6">
      <PageHeader 
        title="Operations Dashboard" 
        description="Overview of your fleet's health and performance."
        actions={<Button>Refresh Data</Button>}
      />
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card title="Design System Test">
          <div className="space-y-4">
            <Input placeholder="Enter search query..." />
            <div className="flex gap-2">
              <StatusBadge status="online" />
              <StatusBadge status="degraded" />
              <StatusBadge status="offline" />
            </div>
          </div>
        </Card>
        <Card title="Mock Table">
           <DataTable columns={columns} data={mockData} keyField="id" />
        </Card>
      </div>
    </div>
  );
}