import { LayoutDashboard, Store, ReceiptText, Settings, CircleHelp, LogOut, History } from 'lucide-react';
import { NavLink, useNavigate } from 'react-router-dom';
import { cn } from '../lib/utils';
import { useAuthStore } from '../store/useAuthStore';
import { authService } from '../services/api';

export function Sidebar() {
  const logout = useAuthStore(state => state.logout);
  const user = useAuthStore(state => state.user);
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await authService.logout();
    } catch {
      // Still clear local session if the server session is already gone
    }
    logout();
    navigate('/');
  };

  const navItems = [
    { icon: LayoutDashboard, label: 'Platform Overview', path: '/' },
    { icon: Store, label: 'Business Directory', path: '/directory' },
    { icon: History, label: 'Audit Logs', path: '/audit-logs' },
    { icon: ReceiptText, label: 'Billing Exceptions', path: '/billing' },
  ];

  return (
    <aside className="fixed left-0 top-0 h-full w-64 border-r border-outline-variant/30 bg-surface-container-lowest flex flex-col py-6 z-50">
      <div className="px-6 mb-10">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-primary-container rounded flex items-center justify-center">
            <LayoutDashboard className="w-5 h-5 text-on-primary-container fill-current" />
          </div>
          <div>
            <h1 className="text-xl font-black text-primary font-h leading-none tracking-tight">VentraPOS</h1>
            <p className="font-ui text-[10px] uppercase tracking-[0.2em] text-outline mt-1 font-medium">Super Admin</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-3 space-y-1">
        <p className="px-3 mb-2 text-[10px] font-ui font-bold text-outline uppercase tracking-[0.15em]">Main Menu</p>
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 px-3 py-2.5 rounded transition-all font-ui text-sm uppercase tracking-wider",
                isActive
                  ? "bg-primary-container/20 text-primary border-r-4 border-primary"
                  : "text-on-surface-variant hover:bg-surface-container-high"
              )
            }
          >
            <item.icon className="w-5 h-5" />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="px-3 pt-4 border-t border-outline-variant/30 space-y-1">
        <NavLink
          to="/settings"
          className="flex items-center gap-3 px-3 py-2.5 text-on-surface-variant hover:bg-surface-container-high rounded transition-all font-ui text-sm uppercase tracking-wider"
        >
          <Settings className="w-5 h-5" />
          <span>Settings</span>
        </NavLink>
        <NavLink
          to="/support"
          className="flex items-center gap-3 px-3 py-2.5 text-on-surface-variant hover:bg-surface-container-high rounded transition-all font-ui text-sm uppercase tracking-wider"
        >
          <CircleHelp className="w-5 h-5" />
          <span>Support</span>
        </NavLink>

        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 text-on-surface-variant hover:bg-error/10 hover:text-error rounded transition-all font-ui text-sm uppercase tracking-wider"
        >
          <LogOut className="w-5 h-5" />
          <span>Logout</span>
        </button>

        <div className="mt-6 px-3 py-4 bg-surface-container rounded-lg border border-outline-variant/20 flex items-center gap-3">
          <div className="h-8 w-8 rounded-full bg-secondary-container flex items-center justify-center text-[10px] font-bold">
            {user?.name?.slice(0, 2).toUpperCase() || 'AD'}
          </div>
          <div className="overflow-hidden">
            <p className="text-xs font-ui font-bold text-on-surface truncate">{user?.name || 'Admin Root'}</p>
            <p className="text-[10px] text-outline truncate">{user?.email || 'admin@ventrapos.io'}</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
