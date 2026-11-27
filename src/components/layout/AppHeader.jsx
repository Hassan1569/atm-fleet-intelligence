import { Menu, Search, Bell } from 'lucide-react';

export default function AppHeader({ toggleSidebar }) {
  return (
    <header className="h-16 bg-surface border-b border-border flex items-center justify-between px-6 shrink-0 z-10 font-sans shadow-sm">
      
      <div className="flex items-center gap-4">
        <button 
          onClick={toggleSidebar}
          className="p-2 text-text-muted hover:text-text-main hover:bg-background rounded-md transition-colors"
          aria-label="Toggle Sidebar"
        >
          <Menu size={20} />
        </button>
        
        <div className="hidden sm:flex items-center text-sm text-text-muted">
          <span className="hover:text-text-main cursor-pointer transition-colors">Operations</span>
          <span className="mx-2">/</span>
          <span className="text-text-main font-medium">Overview</span>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" size={16} />
          <input 
            type="text" 
            placeholder="Search terminals..." 
            className="bg-background border border-border text-sm rounded-md pl-9 pr-4 py-1.5 focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand text-text-main w-64 transition-all"
          />
        </div>
        
        <button className="relative p-2 text-text-muted hover:text-text-main hover:bg-background rounded-md transition-colors">
          <Bell size={20} />
          {/* Notification dot uses the accent color */}
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-accent rounded-full border border-surface"></span>
        </button>
      </div>
    </header>
  );
}