import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, HardDrive, AlertTriangle, Wrench, 
  Bell, BarChart3, FileText, Settings 
} from 'lucide-react';

const navItems = [
  { path: '/', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/devices', label: 'Devices', icon: HardDrive },
  { path: '/incidents', label: 'Incidents', icon: AlertTriangle },
  { path: '/maintenance', label: 'Maintenance', icon: Wrench },
  { path: '/alerts', label: 'Alerts', icon: Bell },
  { path: '/analytics', label: 'Analytics', icon: BarChart3 },
  { path: '/audit', label: 'Audit Logs', icon: FileText },
  { path: '/settings', label: 'Settings', icon: Settings },
];

export default function AppSidebar({ isOpen }) {
  return (
    <aside className={`bg-navy-800 border-r border-navy-700 transition-all duration-300 flex flex-col ${isOpen ? 'w-64' : 'w-20'}`}>
      <div className="h-16 flex items-center px-4 border-b border-navy-700 overflow-hidden whitespace-nowrap">
        <div className="flex items-center gap-3 text-white font-bold text-lg">
          <div className="w-8 h-8 bg-brand-500 rounded flex items-center justify-center shrink-0">
            <HardDrive size={18} className="text-white" />
          </div>
          {isOpen && <span>Fleet Intel</span>}
        </div>
      </div>

      <nav className="flex-1 py-4 px-2 space-y-1 overflow-y-auto">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `
              flex items-center gap-3 px-3 py-2.5 rounded-md transition-colors
              ${isActive ? 'bg-brand-500/10 text-brand-500 font-medium' : 'text-slate-400 hover:bg-navy-700 hover:text-slate-200'}
            `}
          >
            <item.icon size={20} className="shrink-0" />
            {isOpen && <span>{item.label}</span>}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-navy-700">
        <div className="flex items-center gap-3 text-sm text-slate-400">
          <div className="w-8 h-8 rounded-full bg-slate-600 flex items-center justify-center shrink-0 text-white font-bold">
            OP
          </div>
          {isOpen && (
            <div className="overflow-hidden">
              <p className="text-slate-200 font-medium truncate">Operations</p>
              <p className="text-xs truncate">Administrator</p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}