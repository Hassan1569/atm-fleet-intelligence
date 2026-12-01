import DashboardPage from '../features/dashboard/DashboardPage';
import DeviceListPage from '../features/devices/DeviceListPage';
import DeviceDetailPage from '../features/devices/DeviceDetailPage';
import IncidentListPage from '../features/incidents/IncidentListPage';
import MaintenanceListPage from '../features/maintenance/MaintenanceListPage';
import AlertsPage from '../features/alerts/AlertsPage';
import AnalyticsPage from '../features/analytics/AnalyticsPage';
import AuditLogPage from '../features/audit/AuditLogPage';
import SettingsPage from '../features/settings/SettingsPage';
import NotFoundPage from '../features/misc/NotFoundPage';
import MonitoringPage from '../features/monitoring/MonitoringPage';



export const routes = [
  { path: '/', element: <DashboardPage />, label: 'Dashboard' },
  { path: '/devices', element: <DeviceListPage />, label: 'Device Inventory' },
  { path: '/devices/:deviceId', element: <DeviceDetailPage />, label: 'Device Detail' },
  { path: '/incidents', element: <IncidentListPage />, label: 'Incidents' },
  { path: '/maintenance', element: <MaintenanceListPage />, label: 'Maintenance' },
  { path: '/alerts', element: <AlertsPage />, label: 'Alerts Center' },
  { path: '/analytics', element: <AnalyticsPage />, label: 'Analytics' },
  { path: '/audit', element: <AuditLogPage />, label: 'Audit Logs' },
  { path: '/settings', element: <SettingsPage />, label: 'Settings' },
  { path: '*', element: <NotFoundPage />, label: 'Not Found' },
  { path: '/monitoring', element: <MonitoringPage />, label: 'Live Monitoring' },
];