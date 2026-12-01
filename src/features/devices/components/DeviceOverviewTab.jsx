import Card from '../../../components/ui/Card';
import StatusBadge from '../../../components/ui/StatusBadge';

export default function DeviceOverviewTab({ device }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <Card title="Identification">
        <dl className="space-y-4 text-sm">
          <div className="flex justify-between border-b border-border pb-2">
            <dt className="text-text-muted">Terminal ID</dt>
            <dd className="font-medium text-text-main">{device.terminalId}</dd>
          </div>
          <div className="flex justify-between border-b border-border pb-2">
            <dt className="text-text-muted">Device Name</dt>
            <dd className="font-medium text-text-main">{device.name}</dd>
          </div>
          <div className="flex justify-between border-b border-border pb-2">
            <dt className="text-text-muted">Type</dt>
            <dd className="font-medium text-text-main">{device.type}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-text-muted">Serial Number</dt>
            <dd className="font-medium text-text-main">{device.serialNumber}</dd>
          </div>
        </dl>
      </Card>

      <Card title="Network & Location">
        <dl className="space-y-4 text-sm">
          <div className="flex justify-between border-b border-border pb-2">
            <dt className="text-text-muted">IP Address</dt>
            <dd className="font-medium text-text-main">{device.ipAddress}</dd>
          </div>
          <div className="flex justify-between border-b border-border pb-2">
            <dt className="text-text-muted">Branch</dt>
            <dd className="font-medium text-text-main">{device.branchName}</dd>
          </div>
          <div className="flex justify-between border-b border-border pb-2">
            <dt className="text-text-muted">Status</dt>
            <dd><StatusBadge status={device.status} /></dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-text-muted">Last Heartbeat</dt>
            <dd className="font-medium text-text-main">{new Date(device.lastHeartbeat).toLocaleString()}</dd>
          </div>
        </dl>
      </Card>
    </div>
  );
}