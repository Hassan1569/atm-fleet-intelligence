import { cn } from '../../utils/classNames';

export default function StatusBadge({ status, className }) {
  // Map the status string to specific Tailwind color classes
  const statusStyles = {
    online: "bg-status-online/10 text-status-online border-status-online/20",
    degraded: "bg-status-degraded/10 text-status-degraded border-status-degraded/20",
    offline: "bg-status-offline/10 text-status-offline border-status-offline/20",
    maintenance: "bg-status-maintenance/10 text-status-maintenance border-status-maintenance/20",
    unknown: "bg-status-unknown/10 text-status-unknown border-status-unknown/20",
    
    // Incident Severities
    critical: "bg-status-offline/10 text-status-offline border-status-offline/20",
    high: "bg-status-degraded/10 text-status-degraded border-status-degraded/20",
    medium: "bg-yellow-500/10 text-yellow-600 border-yellow-500/20",
    low: "bg-blue-500/10 text-blue-600 border-blue-500/20",
    
    // Maintenance Statuses
    scheduled: "bg-blue-500/10 text-blue-600 border-blue-500/20",
    in_progress: "bg-status-degraded/10 text-status-degraded border-status-degraded/20",
    completed: "bg-status-online/10 text-status-online border-status-online/20",
    cancelled: "bg-status-unknown/10 text-status-unknown border-status-unknown/20",
  };

  const defaultStyle = "bg-slate-100 text-slate-600 border-slate-200";

  return (
    <span className={cn(
      "inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border capitalize",
      statusStyles[status?.toLowerCase()] || defaultStyle,
      className
    )}>
      {status?.replace('_', ' ')}
    </span>
  );
}