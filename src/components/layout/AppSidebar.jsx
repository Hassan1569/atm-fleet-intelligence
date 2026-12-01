import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, HardDrive, AlertTriangle, Wrench, 
  Bell, BarChart3, FileText, Settings 
} from 'lucide-react';
import { Activity } from 'lucide-react';

const navItems = [
  { path: '/', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/devices', label: 'Devices', icon: HardDrive },
  { path: '/incidents', label: 'Incidents', icon: AlertTriangle },
  { path: '/maintenance', label: 'Maintenance', icon: Wrench },
  { path: '/alerts', label: 'Alerts', icon: Bell },
  { path: '/analytics', label: 'Analytics', icon: BarChart3 },
  { path: '/audit', label: 'Audit Logs', icon: FileText },
  { path: '/settings', label: 'Settings', icon: Settings },
  { path: '/monitoring', label: 'Live Monitoring', icon: Activity },
];

export default function AppSidebar({ isOpen }) {
  return (
    <aside className={`bg-brand transition-all duration-300 flex flex-col ${isOpen ? 'w-64' : 'w-20'}`}>
      {/* Logo Area */}
      <div className="h-16 flex items-center px-4 border-b border-brand-dark/50 overflow-hidden whitespace-nowrap">
        <div className="flex items-center gap-3 font-heading font-bold text-lg text-white">
          <div className="w-8 h-8 bg-white/20 rounded flex items-center justify-center shrink-0">
            <HardDrive size={18} className="text-white" />
          </div>
          {isOpen && <span className="tracking-wide">Fleet Intel</span>}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 px-2 space-y-1 overflow-y-auto">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `
              flex items-center gap-3 px-3 py-2.5 rounded-md transition-colors font-heading text-sm
              ${isActive 
                ? 'bg-white text-brand font-semibold shadow-sm' 
                : 'text-white/80 hover:bg-brand-dark hover:text-white'}
            `}
          >
            <item.icon size={20} className="shrink-0" />
            {isOpen && <span>{item.label}</span>}
          </NavLink>
        ))}
      </nav>

      {/* User Profile */}
      <div className="p-4 border-t border-brand-dark/50">
        <div className="flex items-center gap-3 text-sm">
          <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center shrink-0 text-white font-bold font-heading">
            OP
          </div>
          {isOpen && (
            <div className="overflow-hidden text-white">
              <p className="font-medium truncate font-heading">Operations</p>
              <p className="text-xs text-white/70 truncate">Administrator</p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}