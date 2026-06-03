import { useLocation, useNavigate } from 'react-router-dom';
import { Plus, Bell, Menu, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const titles = {
  '/dashboard': 'Dashboard',
  '/new-plan': 'Generate New Plan',
};

export default function TopBar() {
  const { user, sidebarOpen, setSidebarOpen } = useApp();
  const location = useLocation();
  const navigate = useNavigate();

  const title = titles[location.pathname] ||
    (location.pathname.startsWith('/plan/') ? 'Business Plan' : 'Insightify');

  const initials = user?.name
    ? user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : 'U';

  return (
    <header className="h-16 flex items-center justify-between px-4 sm:px-6 border-b border-white/10 bg-[#0B1426]/95 backdrop-blur-md flex-shrink-0 sticky top-0 z-20">
      <div className="flex items-center gap-3">
        <button
          onClick={() => setSidebarOpen(v => !v)}
          className="lg:hidden w-9 h-9 rounded-lg border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/5 transition-all duration-150 flex-shrink-0"
          aria-label="Toggle sidebar"
        >
          {sidebarOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
        <div>
          <h1 className="text-sm sm:text-base font-semibold font-display text-white leading-tight">
            {title}
          </h1>
          <p className="text-[10px] sm:text-xs text-slate-400 font-medium">
            {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
          </p>
        </div>
      </div>
      
      <div className="flex items-center gap-2.5 sm:gap-3">
        <button
          onClick={() => navigate('/new-plan')}
          className="btn-primary border-none shadow-md text-xs py-1.5 px-3 flex items-center gap-1.5 hover:scale-105 transition-transform"
        >
          <Plus size={14} />
          <span className="hidden sm:inline">New Plan</span>
        </button>
        
        <div className="relative hidden sm:block">
          <button className="w-9 h-9 rounded-lg border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/5 transition-all duration-150">
            <Bell size={16} />
          </button>
          <span className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-emerald-500 ring-2 ring-[#0B1426]" />
        </div>
        
        <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-brand-600 to-brand-400 text-white flex items-center justify-center text-xs font-bold shadow-md flex-shrink-0">
          {initials}
        </div>
      </div>
    </header>
  );
}
