import { NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, Sparkles, LogOut, ChevronLeft,
  ChevronRight, Zap, FileText,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import clsx from 'clsx';

const navItems = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/new-plan', icon: Sparkles, label: 'New Plan' },
];

export default function Sidebar() {
  const { sidebarOpen, setSidebarOpen, user, logout, plans } = useApp();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleNavClick = () => {
    if (window.innerWidth < 1024) {
      setSidebarOpen(false);
    }
  };

  return (
    <>
      {/* Desktop sidebar */}
      <motion.aside
        animate={{ width: sidebarOpen ? 240 : 72 }}
        transition={{ duration: 0.25, ease: 'easeInOut' }}
        className="relative hidden lg:flex flex-col h-screen bg-[#0B1426] border-r border-white/10 overflow-hidden flex-shrink-0 z-30"
      >
        <SidebarContent
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          user={user}
          plans={plans}
          handleLogout={handleLogout}
          handleNavClick={handleNavClick}
          showToggle={true}
        />
      </motion.aside>

      {/* Mobile sidebar overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.aside
            initial={{ x: -280 }}
            animate={{ x: 0 }}
            exit={{ x: -280 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="fixed top-0 left-0 lg:hidden flex flex-col h-screen w-64 bg-[#0B1426] border-r border-white/10 overflow-hidden flex-shrink-0 z-30 shadow-modal"
          >
            <SidebarContent
              sidebarOpen={true}
              setSidebarOpen={setSidebarOpen}
              user={user}
              plans={plans}
              handleLogout={handleLogout}
              handleNavClick={handleNavClick}
              showToggle={false}
            />
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}

function SidebarContent({ sidebarOpen, setSidebarOpen, user, plans, handleLogout, handleNavClick, showToggle }) {
  return (
    <div className="flex flex-col h-full bg-transparent">
      {/* Brand Header */}
      <div className="flex items-center gap-3 px-4 h-16 border-b border-white/10 flex-shrink-0">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-brand-600 to-brand-400 flex items-center justify-center flex-shrink-0 shadow-sm">
          <Zap size={16} className="text-white" />
        </div>
        <AnimatePresence>
          {sidebarOpen && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.15 }}
              className="overflow-hidden"
            >
              <span className="font-display font-semibold text-white text-base whitespace-nowrap">
                Insightify
              </span>
              <p className="text-[10px] text-slate-400 font-medium -mt-0.5">Enterprise Strategy</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto overflow-x-hidden">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            onClick={handleNavClick}
            className={({ isActive }) =>
              clsx('flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150',
                isActive
                  ? 'text-brand-400 bg-brand-500/10 border border-brand-500/20'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              )
            }
            title={!sidebarOpen ? label : undefined}
          >
            <Icon size={16} className="flex-shrink-0" />
            <AnimatePresence>
              {sidebarOpen && (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="whitespace-nowrap"
                >
                  {label}
                </motion.span>
              )}
            </AnimatePresence>
          </NavLink>
        ))}

        {/* Recent Plans section */}
        {sidebarOpen && plans.length > 0 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pt-5">
            <p className="px-3 text-[10px] font-semibold uppercase tracking-wider text-textSecondary mb-2">
              Recent Plans
            </p>
            <div className="space-y-1">
              {plans.slice(0, 5).map(plan => (
                <NavLink
                  key={plan.id}
                  to={`/plan/${plan.id}`}
                  onClick={handleNavClick}
                  className={({ isActive }) =>
                    clsx('flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-150 truncate',
                      isActive
                        ? 'text-brand-400 bg-brand-500/10 border border-brand-500/20'
                        : 'text-slate-400 hover:text-white hover:bg-white/5'
                    )
                  }
                >
                  <FileText size={12} className="flex-shrink-0" />
                  <span className="truncate">{plan.title}</span>
                </NavLink>
              ))}
            </div>
          </motion.div>
        )}
      </nav>

      {/* User Session Footer */}
      <div className="border-t border-white/10 p-3 space-y-1.5 flex-shrink-0 bg-transparent">
        {sidebarOpen && user && (
          <div className="px-3 py-1.5 mb-1 bg-white/5 rounded-lg border border-white/10">
            <p className="text-xs font-semibold text-white truncate">{user.name}</p>
            <p className="text-[10px] text-slate-400 truncate">{user.email}</p>
          </div>
        )}
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 w-full px-3 py-2 rounded-lg text-xs font-medium text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-all duration-150"
          title={!sidebarOpen ? 'Log out' : undefined}
        >
          <LogOut size={16} className="flex-shrink-0" />
          <AnimatePresence>
            {sidebarOpen && (
              <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                Log out
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>

      {/* Toggle button - desktop only */}
      {showToggle && (
        <button
          onClick={() => setSidebarOpen(v => !v)}
          className="absolute -right-3 top-20 w-6 h-6 rounded-full bg-[#0B1426] border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-white/20 active:scale-95 transition-all duration-150 z-10"
        >
          {sidebarOpen ? <ChevronLeft size={10} /> : <ChevronRight size={10} />}
        </button>
      )}
    </div>
  );
}
