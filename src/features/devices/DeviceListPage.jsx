import { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../../components/layout/PageHeader';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import DataTable from '../../components/tables/DataTable';
import StatusBadge from '../../components/ui/StatusBadge';
import DeviceForm from './components/DeviceForm';
import { getDevices, createDevice } from '../../services/devices.service';
import { useDebounce } from '../../hooks/useDebounce';
import { Search, Plus } from 'lucide-react';

export default function DeviceListPage() {
  const [devices, setDevices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  
  // Filter & Sort State
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearch = useDebounce(searchTerm, 300);
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [sortConfig, setSortConfig] = useState({ key: 'id', direction: 'asc' });

  const fetchDevices = async () => {
    setLoading(true);
    const data = await getDevices();
    setDevices(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchDevices();
  }, []);

  // Derived filtered & sorted data
  const processedDevices = useMemo(() => {
    let result = [...devices];

    // Search
    if (debouncedSearch) {
      const lowerSearch = debouncedSearch.toLowerCase();
      result = result.filter(d => 
        d.terminalId.toLowerCase().includes(lowerSearch) || 
        d.name.toLowerCase().includes(lowerSearch) ||
        d.ipAddress.includes(lowerSearch)
      );
    }

    // Filter
    if (statusFilter !== 'all') result = result.filter(d => d.status === statusFilter);
    if (typeFilter !== 'all') result = result.filter(d => d.type === typeFilter);

    // Sort
    result.sort((a, b) => {
      if (a[sortConfig.key] < b[sortConfig.key]) return sortConfig.direction === 'asc' ? -1 : 1;
      if (a[sortConfig.key] > b[sortConfig.key]) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });

    return result;
  }, [devices, debouncedSearch, statusFilter, typeFilter, sortConfig]);

  const handleCreateDevice = async (data) => {
    await createDevice(data);
    setIsFormOpen(false);
    fetchDevices();
  };

  const columns = [
    { header: 'Terminal ID', accessor: 'terminalId' },
    { header: 'Name', accessor: 'name' },
    { header: 'Type', accessor: 'type' },
    { header: 'Branch', accessor: 'branchName' },
    { header: 'IP', accessor: 'ipAddress' },
    { header: 'Status', cell: (row) => <StatusBadge status={row.status} /> },
    { header: 'Actions', cell: (row) => (
        <Link to={`/devices/${row.id}`} className="text-brand hover:underline font-medium text-sm">
          View
        </Link>
      ) 
    }
  ];

  return (
    <div className="space-y-6">
      <PageHeader 
        title="Device Inventory" 
        description="Manage and monitor all terminals across the fleet."
        actions={
          <Button onClick={() => setIsFormOpen(true)} className="gap-2">
            <Plus size={16} /> Add Device
          </Button>
        }
      />

      {isFormOpen && (
        <Card title="Create New Device">
          <DeviceForm 
            onSubmit={handleCreateDevice} 
            onCancel={() => setIsFormOpen(false)} 
          />
        </Card>
      )}

      <Card>
        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" size={18} />
            <Input 
              placeholder="Search by Terminal ID, Name, or IP..." 
              className="pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex gap-4">
            <Select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="w-40">
              <option value="all">All Statuses</option>
              <option value="online">Online</option>
              <option value="offline">Offline</option>
              <option value="degraded">Degraded</option>
              <option value="maintenance">Maintenance</option>
            </Select>
            <Select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} className="w-32">
              <option value="all">All Types</option>
              <option value="ATM">ATM</option>
              <option value="CDM">CDM</option>
              <option value="STM">STM</option>
            </Select>
          </div>
        </div>

        {/* Table */}
        {loading ? (
          <div className="text-center py-10 text-text-muted">Loading inventory...</div>
        ) : (
          <DataTable 
            columns={columns} 
            data={processedDevices} 
            keyField="id" 
          />
        )}
      </Card>
    </div>
  );
}