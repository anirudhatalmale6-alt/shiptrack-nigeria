import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Building2,
  Search,
  Filter,
  Plus,
  Star,
  MoreHorizontal,
  Eye,
  Ban,
  X,
  Users,
  Package,
  CreditCard,
  TrendingUp,
  Calendar,
  CheckCircle2,
  Clock,
  AlertTriangle,
  ChevronDown,
} from 'lucide-react';
import { LOGISTICS_COMPANIES, formatNaira } from '@/data/trackingData';

// Extend with extra companies to reach 10 total
const EXTRA_COMPANIES = [
  { id: 'swift', name: 'SwiftMove Lagos', code: 'SML', logo: '🏃', color: '#06B6D4', activeShipments: 2100, agents: 65, rating: 4.0 },
  { id: 'abc', name: 'ABC Transport Logistics', code: 'ABC', logo: '🚌', color: '#EF4444', activeShipments: 6800, agents: 195, rating: 4.3 },
  { id: 'dellyman', name: 'Dellyman', code: 'DLM', logo: '🛵', color: '#8B5CF6', activeShipments: 3900, agents: 110, rating: 4.2 },
  { id: 'kobo360', name: 'Kobo360', code: 'K360', logo: '🌍', color: '#F59E0B', activeShipments: 7500, agents: 200, rating: 4.4 },
];

const ALL_COMPANIES = [...LOGISTICS_COMPANIES, ...EXTRA_COMPANIES].map((c, idx) => ({
  ...c,
  plan: ['Enterprise', 'Business', 'Business', 'Starter', 'Enterprise', 'Business', 'Starter', 'Enterprise', 'Business', 'Business'][idx],
  status: idx < 8 ? 'Active' : idx === 8 ? 'Trial' : 'Active',
  joinDate: [
    '2024-03-15', '2024-06-20', '2024-08-10', '2025-01-05', '2023-11-22',
    '2024-12-01', '2026-05-28', '2024-04-18', '2025-07-14', '2025-02-11',
  ][idx],
  monthlyRevenue: [200000, 75000, 75000, 25000, 200000, 75000, 25000, 200000, 75000, 75000][idx],
  totalShipments: [145000, 89000, 52000, 28000, 124000, 38000, 8500, 67000, 41000, 72000][idx],
}));

// Add some suspended / trial entries for the stats
const COMPANY_STATS = { total: 156, active: 142, trial: 8, suspended: 6 };

const STATUS_CONFIG = {
  Active: { bg: '#10B98115', text: '#10B981', dot: '#10B981' },
  Trial: { bg: '#F59E0B15', text: '#F59E0B', dot: '#F59E0B' },
  Suspended: { bg: '#EF444415', text: '#EF4444', dot: '#EF4444' },
};

const PLAN_FILTERS = ['All Plans', 'Starter', 'Business', 'Enterprise'];
const STATUS_FILTERS = ['All Status', 'Active', 'Trial', 'Suspended'];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.05 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35 } },
};

export default function AdminCompanies() {
  const [search, setSearch] = useState('');
  const [planFilter, setPlanFilter] = useState('All Plans');
  const [statusFilter, setStatusFilter] = useState('All Status');
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [showPlanDropdown, setShowPlanDropdown] = useState(false);
  const [showStatusDropdown, setShowStatusDropdown] = useState(false);

  const filtered = useMemo(() => {
    return ALL_COMPANIES.filter((c) => {
      const matchSearch =
        !search ||
        c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.code.toLowerCase().includes(search.toLowerCase());
      const matchPlan = planFilter === 'All Plans' || c.plan === planFilter;
      const matchStatus = statusFilter === 'All Status' || c.status === statusFilter;
      return matchSearch && matchPlan && matchStatus;
    });
  }, [search, planFilter, statusFilter]);

  const formatDate = (dateStr) =>
    new Date(dateStr).toLocaleDateString('en-NG', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Header */}
      <motion.div variants={itemVariants} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-white text-2xl font-bold">Registered Companies</h1>
          <p className="text-[#94A3B8] text-sm mt-1">Manage all logistics companies on the platform</p>
        </div>
        <button className="inline-flex items-center gap-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white px-4 py-2.5 rounded-lg text-sm font-medium transition-colors self-start sm:self-auto">
          <Plus className="w-4 h-4" />
          Add Company
        </button>
      </motion.div>

      {/* Stats */}
      <motion.div variants={itemVariants} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Companies', value: COMPANY_STATS.total, icon: Building2, color: '#2563EB' },
          { label: 'Active', value: COMPANY_STATS.active, icon: CheckCircle2, color: '#10B981' },
          { label: 'Trial', value: COMPANY_STATS.trial, icon: Clock, color: '#F59E0B' },
          { label: 'Suspended', value: COMPANY_STATS.suspended, icon: AlertTriangle, color: '#EF4444' },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="bg-[#1E293B] border border-[#334155] rounded-xl p-4 flex items-center gap-3"
            >
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: `${stat.color}15` }}
              >
                <Icon className="w-5 h-5" style={{ color: stat.color }} />
              </div>
              <div>
                <p className="text-white text-xl font-bold">{stat.value}</p>
                <p className="text-[#64748B] text-xs">{stat.label}</p>
              </div>
            </div>
          );
        })}
      </motion.div>

      {/* Filters */}
      <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-3">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748B]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search companies..."
            className="w-full bg-[#1E293B] border border-[#334155] rounded-lg pl-10 pr-4 py-2.5 text-white text-sm placeholder-[#475569] focus:outline-none focus:border-[#2563EB] transition-colors"
          />
        </div>

        {/* Plan filter dropdown */}
        <div className="relative">
          <button
            onClick={() => {
              setShowPlanDropdown(!showPlanDropdown);
              setShowStatusDropdown(false);
            }}
            className="flex items-center gap-2 bg-[#1E293B] border border-[#334155] rounded-lg px-4 py-2.5 text-[#CBD5E1] text-sm hover:border-[#475569] transition-colors min-w-[140px]"
          >
            <Filter className="w-4 h-4 text-[#64748B]" />
            {planFilter}
            <ChevronDown className="w-4 h-4 text-[#64748B] ml-auto" />
          </button>
          {showPlanDropdown && (
            <div className="absolute top-12 left-0 w-full bg-[#1E293B] border border-[#334155] rounded-lg shadow-xl z-10 py-1">
              {PLAN_FILTERS.map((p) => (
                <button
                  key={p}
                  onClick={() => {
                    setPlanFilter(p);
                    setShowPlanDropdown(false);
                  }}
                  className={`w-full text-left px-4 py-2 text-sm transition-colors ${
                    planFilter === p
                      ? 'text-[#2563EB] bg-[#2563EB]/10'
                      : 'text-[#CBD5E1] hover:bg-[#334155]/50'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Status filter dropdown */}
        <div className="relative">
          <button
            onClick={() => {
              setShowStatusDropdown(!showStatusDropdown);
              setShowPlanDropdown(false);
            }}
            className="flex items-center gap-2 bg-[#1E293B] border border-[#334155] rounded-lg px-4 py-2.5 text-[#CBD5E1] text-sm hover:border-[#475569] transition-colors min-w-[140px]"
          >
            <Filter className="w-4 h-4 text-[#64748B]" />
            {statusFilter}
            <ChevronDown className="w-4 h-4 text-[#64748B] ml-auto" />
          </button>
          {showStatusDropdown && (
            <div className="absolute top-12 left-0 w-full bg-[#1E293B] border border-[#334155] rounded-lg shadow-xl z-10 py-1">
              {STATUS_FILTERS.map((s) => (
                <button
                  key={s}
                  onClick={() => {
                    setStatusFilter(s);
                    setShowStatusDropdown(false);
                  }}
                  className={`w-full text-left px-4 py-2 text-sm transition-colors ${
                    statusFilter === s
                      ? 'text-[#2563EB] bg-[#2563EB]/10'
                      : 'text-[#CBD5E1] hover:bg-[#334155]/50'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          )}
        </div>
      </motion.div>

      {/* Companies table */}
      <motion.div
        variants={itemVariants}
        className="bg-[#1E293B] border border-[#334155] rounded-xl overflow-hidden"
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#334155]">
                <th className="text-left text-[#64748B] text-xs font-medium px-5 py-3">Company</th>
                <th className="text-left text-[#64748B] text-xs font-medium px-5 py-3">Plan</th>
                <th className="text-left text-[#64748B] text-xs font-medium px-5 py-3 hidden md:table-cell">Shipments</th>
                <th className="text-left text-[#64748B] text-xs font-medium px-5 py-3 hidden lg:table-cell">Agents</th>
                <th className="text-left text-[#64748B] text-xs font-medium px-5 py-3 hidden md:table-cell">Rating</th>
                <th className="text-left text-[#64748B] text-xs font-medium px-5 py-3">Status</th>
                <th className="text-left text-[#64748B] text-xs font-medium px-5 py-3 hidden lg:table-cell">Joined</th>
                <th className="text-right text-[#64748B] text-xs font-medium px-5 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((company) => {
                const statusStyle = STATUS_CONFIG[company.status];
                return (
                  <tr
                    key={company.id}
                    onClick={() => setSelectedCompany(company)}
                    className="border-b border-[#334155]/50 last:border-0 hover:bg-[#334155]/20 transition-colors cursor-pointer"
                  >
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <span className="text-xl flex-shrink-0">{company.logo}</span>
                        <div>
                          <p className="text-white text-sm font-medium">{company.name}</p>
                          <p className="text-[#64748B] text-xs">{company.code}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3.5">
                      <span
                        className="inline-block text-xs font-medium px-2.5 py-1 rounded-full"
                        style={{
                          backgroundColor:
                            company.plan === 'Enterprise'
                              ? '#F9731615'
                              : company.plan === 'Business'
                              ? '#2563EB15'
                              : '#64748B15',
                          color:
                            company.plan === 'Enterprise'
                              ? '#F97316'
                              : company.plan === 'Business'
                              ? '#2563EB'
                              : '#94A3B8',
                        }}
                      >
                        {company.plan}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 hidden md:table-cell">
                      <span className="text-[#CBD5E1] text-sm">
                        {company.activeShipments.toLocaleString()}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 hidden lg:table-cell">
                      <span className="text-[#CBD5E1] text-sm">{company.agents}</span>
                    </td>
                    <td className="px-5 py-3.5 hidden md:table-cell">
                      <div className="flex items-center gap-1">
                        <Star className="w-3.5 h-3.5 text-[#F59E0B] fill-[#F59E0B]" />
                        <span className="text-[#CBD5E1] text-sm">{company.rating}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3.5">
                      <span
                        className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full"
                        style={{ backgroundColor: statusStyle.bg, color: statusStyle.text }}
                      >
                        <span
                          className="w-1.5 h-1.5 rounded-full"
                          style={{ backgroundColor: statusStyle.dot }}
                        />
                        {company.status}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 hidden lg:table-cell">
                      <span className="text-[#94A3B8] text-sm">{formatDate(company.joinDate)}</span>
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedCompany(company);
                          }}
                          className="p-1.5 rounded-lg text-[#94A3B8] hover:text-white hover:bg-[#334155] transition-colors"
                          title="View details"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={(e) => e.stopPropagation()}
                          className="p-1.5 rounded-lg text-[#94A3B8] hover:text-[#EF4444] hover:bg-[#EF4444]/10 transition-colors"
                          title="Suspend"
                        >
                          <Ban className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}

              {filtered.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-5 py-12 text-center">
                    <p className="text-[#64748B] text-sm">No companies match your filters</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="px-5 py-3 border-t border-[#334155] flex items-center justify-between">
          <span className="text-[#64748B] text-xs">
            Showing {filtered.length} of {ALL_COMPANIES.length} companies (sample data)
          </span>
        </div>
      </motion.div>

      {/* Company detail modal */}
      <AnimatePresence>
        {selectedCompany && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 z-50"
              onClick={() => setSelectedCompany(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-4 md:inset-auto md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-2xl md:max-h-[85vh] bg-[#1E293B] border border-[#334155] rounded-2xl shadow-2xl z-50 overflow-y-auto"
            >
              {/* Modal header */}
              <div className="sticky top-0 bg-[#1E293B] border-b border-[#334155] px-6 py-4 flex items-center justify-between z-10">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{selectedCompany.logo}</span>
                  <div>
                    <h2 className="text-white font-bold text-lg">{selectedCompany.name}</h2>
                    <p className="text-[#64748B] text-sm">Code: {selectedCompany.code}</p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedCompany(null)}
                  className="p-2 rounded-lg text-[#94A3B8] hover:text-white hover:bg-[#334155] transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 space-y-6">
                {/* Status + plan */}
                <div className="flex items-center gap-3 flex-wrap">
                  <span
                    className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full"
                    style={{
                      backgroundColor: STATUS_CONFIG[selectedCompany.status].bg,
                      color: STATUS_CONFIG[selectedCompany.status].text,
                    }}
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ backgroundColor: STATUS_CONFIG[selectedCompany.status].dot }}
                    />
                    {selectedCompany.status}
                  </span>
                  <span
                    className="inline-block text-xs font-medium px-3 py-1.5 rounded-full"
                    style={{
                      backgroundColor:
                        selectedCompany.plan === 'Enterprise'
                          ? '#F9731615'
                          : selectedCompany.plan === 'Business'
                          ? '#2563EB15'
                          : '#64748B15',
                      color:
                        selectedCompany.plan === 'Enterprise'
                          ? '#F97316'
                          : selectedCompany.plan === 'Business'
                          ? '#2563EB'
                          : '#94A3B8',
                    }}
                  >
                    {selectedCompany.plan} Plan
                  </span>
                  <span className="text-[#64748B] text-xs">
                    Joined {formatDate(selectedCompany.joinDate)}
                  </span>
                </div>

                {/* Quick stats grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {[
                    { label: 'Active Shipments', value: selectedCompany.activeShipments.toLocaleString(), icon: Package, color: '#2563EB' },
                    { label: 'Total Agents', value: selectedCompany.agents, icon: Users, color: '#F97316' },
                    { label: 'Rating', value: `${selectedCompany.rating} / 5.0`, icon: Star, color: '#F59E0B' },
                    { label: 'Monthly Revenue', value: formatNaira(selectedCompany.monthlyRevenue), icon: CreditCard, color: '#10B981' },
                  ].map((s) => {
                    const Icon = s.icon;
                    return (
                      <div
                        key={s.label}
                        className="bg-[#0F172A] border border-[#334155]/50 rounded-lg p-3"
                      >
                        <Icon className="w-4 h-4 mb-2" style={{ color: s.color }} />
                        <p className="text-white text-lg font-bold">{s.value}</p>
                        <p className="text-[#64748B] text-xs">{s.label}</p>
                      </div>
                    );
                  })}
                </div>

                {/* Usage stats */}
                <div>
                  <h3 className="text-white font-semibold mb-3">Usage Statistics</h3>
                  <div className="space-y-3">
                    {[
                      { label: 'Total Shipments Processed', value: selectedCompany.totalShipments?.toLocaleString() || '0', pct: 78 },
                      { label: 'SMS Notifications Sent', value: ((selectedCompany.totalShipments || 0) * 3).toLocaleString(), pct: 65 },
                      { label: 'API Calls (This Month)', value: ((selectedCompany.activeShipments || 0) * 12).toLocaleString(), pct: 42 },
                    ].map((usage) => (
                      <div key={usage.label}>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-[#CBD5E1] text-sm">{usage.label}</span>
                          <span className="text-white text-sm font-medium">{usage.value}</span>
                        </div>
                        <div className="h-1.5 bg-[#0F172A] rounded-full overflow-hidden">
                          <div
                            className="h-full bg-[#2563EB] rounded-full transition-all duration-500"
                            style={{ width: `${usage.pct}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Billing history */}
                <div>
                  <h3 className="text-white font-semibold mb-3">Recent Billing</h3>
                  <div className="space-y-2">
                    {[
                      { date: 'Jun 1, 2026', amount: selectedCompany.monthlyRevenue, status: 'Paid' },
                      { date: 'May 1, 2026', amount: selectedCompany.monthlyRevenue, status: 'Paid' },
                      { date: 'Apr 1, 2026', amount: selectedCompany.monthlyRevenue, status: 'Paid' },
                    ].map((bill, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between py-2.5 px-3 bg-[#0F172A] rounded-lg border border-[#334155]/50"
                      >
                        <div className="flex items-center gap-3">
                          <Calendar className="w-4 h-4 text-[#64748B]" />
                          <span className="text-[#CBD5E1] text-sm">{bill.date}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-white text-sm font-medium">
                            {formatNaira(bill.amount)}
                          </span>
                          <span className="text-[#10B981] text-xs font-medium bg-[#10B981]/10 px-2 py-0.5 rounded-full">
                            {bill.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-3 pt-2">
                  <button className="flex-1 bg-[#2563EB] hover:bg-[#1D4ED8] text-white py-2.5 rounded-lg text-sm font-medium transition-colors">
                    Edit Company
                  </button>
                  <button className="flex-1 bg-[#EF4444]/10 hover:bg-[#EF4444]/20 text-[#EF4444] py-2.5 rounded-lg text-sm font-medium border border-[#EF4444]/20 transition-colors">
                    Suspend Company
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
