import { Menu, Search, Bell } from 'lucide-react';

export default function AppHeader({ toggleSidebar }) {
  return (
    <header className="h-16 bg-navy-800 border-b border-navy-700 flex items-center justify-between px-6 shrink-0 z-10">
      <div className="flex items-center gap-4">
        <button 
          onClick={toggleSidebar}
          className="p-2 text-slate-400 hover:text-white hover:bg-navy-700 rounded-md transition-colors"
          aria-label="Toggle Sidebar"
        >
          <Menu size={20} />
        </button>
        <div className="hidden sm:flex items-center text-sm text-slate-400">
          <span className="hover:text-slate-200 cursor-pointer">Operations</span>
          <span className="mx-2">/</span>
          <span className="text-slate-100 font-medium">Overview</span>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
          <input 
            type="text" 
            placeholder="Search terminals..." 
            className="bg-navy-900 border border-navy-700 text-sm rounded-md pl-9 pr-4 py-1.5 focus:outline-none focus:border-brand-500 text-slate-200 w-64 transition-colors"
          />
        </div>
        <button className="relative p-2 text-slate-400 hover:text-white hover:bg-navy-700 rounded-md transition-colors">
          <Bell size={20} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-status-offline rounded-full border border-navy-800"></span>
        </button>
      </div>
    </header>
  );
}