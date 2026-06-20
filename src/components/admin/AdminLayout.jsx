import { useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Shield,
  LayoutDashboard,
  Building2,
  CreditCard,
  ArrowLeft,
  Bell,
  ChevronRight,
  Menu,
  X,
  User,
  LogOut,
  Settings,
  ChevronDown,
} from 'lucide-react';

const NAV_ITEMS = [
  { path: '/admin', label: 'Dashboard', icon: LayoutDashboard, exact: true },
  { path: '/admin/companies', label: 'Companies', icon: Building2 },
  { path: '/admin/billing', label: 'Billing', icon: CreditCard },
];

const BREADCRUMB_LABELS = {
  '/admin': 'Dashboard',
  '/admin/companies': 'Companies',
  '/admin/billing': 'Billing',
};

export default function AdminLayout() {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [notifications] = useState([
    { id: 1, text: 'New company registration: FastTrack Logistics', time: '5m ago' },
    { id: 2, text: 'Payment received from GIG Logistics', time: '12m ago' },
    { id: 3, text: 'System update completed successfully', time: '1h ago' },
  ]);
  const [notifOpen, setNotifOpen] = useState(false);

  const isActive = (item) => {
    if (item.exact) return location.pathname === item.path;
    return location.pathname.startsWith(item.path);
  };

  const currentPage = BREADCRUMB_LABELS[location.pathname] || 'Dashboard';

  return (
    <div className="min-h-screen bg-[#0F172A] flex">
      {/* Mobile sidebar overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-[#0F172A] border-r border-[#334155] flex flex-col transform transition-transform duration-300 ease-in-out ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Logo */}
        <div className="h-16 flex items-center gap-3 px-6 border-b border-[#334155]">
          <div className="w-9 h-9 rounded-lg bg-[#2563EB] flex items-center justify-center">
            <Shield className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-white font-bold text-lg leading-tight">ShipTrack</h1>
            <span className="text-[#94A3B8] text-xs">Admin Panel</span>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="ml-auto lg:hidden text-[#94A3B8] hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = isActive(item);
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                  active
                    ? 'bg-[#2563EB] text-white shadow-lg shadow-[#2563EB]/25'
                    : 'text-[#94A3B8] hover:text-white hover:bg-[#1E293B]'
                }`}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Bottom section */}
        <div className="px-3 pb-4 space-y-2">
          <Link
            to="/"
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-[#94A3B8] hover:text-white hover:bg-[#1E293B] transition-all duration-200"
          >
            <ArrowLeft className="w-5 h-5 flex-shrink-0" />
            Back to Website
          </Link>

          <div className="border-t border-[#334155] pt-3 mt-2">
            <div className="flex items-center gap-3 px-3 py-2">
              <div className="w-9 h-9 rounded-full bg-[#2563EB]/20 flex items-center justify-center">
                <User className="w-4 h-4 text-[#2563EB]" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-white text-sm font-medium truncate">Platform Admin</p>
                <p className="text-[#64748B] text-xs truncate">Super Admin</p>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top header */}
        <header className="h-16 bg-[#1E293B] border-b border-[#334155] flex items-center justify-between px-4 lg:px-6 sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden text-[#94A3B8] hover:text-white"
            >
              <Menu className="w-6 h-6" />
            </button>

            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-sm">
              <span className="text-[#64748B]">Admin</span>
              <ChevronRight className="w-4 h-4 text-[#475569]" />
              <span className="text-white font-medium">{currentPage}</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => {
                  setNotifOpen(!notifOpen);
                  setUserDropdownOpen(false);
                }}
                className="relative p-2 rounded-lg text-[#94A3B8] hover:text-white hover:bg-[#334155] transition-colors"
              >
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-[#F97316] rounded-full" />
              </button>

              <AnimatePresence>
                {notifOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 top-12 w-80 bg-[#1E293B] border border-[#334155] rounded-xl shadow-2xl overflow-hidden"
                  >
                    <div className="px-4 py-3 border-b border-[#334155]">
                      <h3 className="text-white text-sm font-semibold">Notifications</h3>
                    </div>
                    <div className="max-h-64 overflow-y-auto">
                      {notifications.map((n) => (
                        <div
                          key={n.id}
                          className="px-4 py-3 hover:bg-[#334155]/50 transition-colors border-b border-[#334155]/50 last:border-0"
                        >
                          <p className="text-[#CBD5E1] text-sm">{n.text}</p>
                          <p className="text-[#64748B] text-xs mt-1">{n.time}</p>
                        </div>
                      ))}
                    </div>
                    <div className="px-4 py-2 border-t border-[#334155]">
                      <button className="text-[#2563EB] text-xs font-medium hover:text-[#3B82F6]">
                        View all notifications
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* User dropdown */}
            <div className="relative">
              <button
                onClick={() => {
                  setUserDropdownOpen(!userDropdownOpen);
                  setNotifOpen(false);
                }}
                className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-[#334155] transition-colors"
              >
                <div className="w-8 h-8 rounded-full bg-[#2563EB] flex items-center justify-center">
                  <span className="text-white text-sm font-bold">PA</span>
                </div>
                <span className="hidden md:block text-white text-sm font-medium">Admin</span>
                <ChevronDown className="w-4 h-4 text-[#94A3B8] hidden md:block" />
              </button>

              <AnimatePresence>
                {userDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 top-12 w-56 bg-[#1E293B] border border-[#334155] rounded-xl shadow-2xl overflow-hidden"
                  >
                    <div className="px-4 py-3 border-b border-[#334155]">
                      <p className="text-white text-sm font-medium">Platform Admin</p>
                      <p className="text-[#64748B] text-xs">admin@shiptrack.ng</p>
                    </div>
                    <div className="py-1">
                      <button className="w-full flex items-center gap-3 px-4 py-2.5 text-[#94A3B8] hover:text-white hover:bg-[#334155]/50 text-sm transition-colors">
                        <Settings className="w-4 h-4" />
                        Settings
                      </button>
                      <Link
                        to="/admin/login"
                        className="w-full flex items-center gap-3 px-4 py-2.5 text-[#EF4444] hover:bg-[#334155]/50 text-sm transition-colors"
                      >
                        <LogOut className="w-4 h-4" />
                        Sign Out
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main
          className="flex-1 overflow-y-auto p-4 lg:p-6"
          onClick={() => {
            setNotifOpen(false);
            setUserDropdownOpen(false);
          }}
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
}
