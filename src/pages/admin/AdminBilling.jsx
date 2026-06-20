import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  DollarSign,
  CreditCard,
  TrendingUp,
  Download,
  ArrowUpRight,
  Building2,
  Landmark,
  Smartphone,
  CheckCircle2,
  Clock,
  XCircle,
  Calendar,
  BarChart3,
} from 'lucide-react';
import { LOGISTICS_COMPANIES, PRICING_PLANS, formatNaira } from '@/data/trackingData';

const REVENUE_OVERVIEW = [
  {
    label: 'Total Monthly Revenue',
    value: '₦45.2M',
    rawValue: 45200000,
    change: '+12.3%',
    trend: 'up',
    icon: DollarSign,
    color: '#10B981',
  },
  {
    label: 'Active Subscriptions',
    value: '142',
    change: '+8 this month',
    trend: 'up',
    icon: CreditCard,
    color: '#2563EB',
  },
  {
    label: 'MRR Growth',
    value: '+12.3%',
    change: 'vs last month',
    trend: 'up',
    icon: TrendingUp,
    color: '#F97316',
  },
];

const REVENUE_BY_PLAN = [
  { plan: 'Starter', subscribers: 42, revenue: 1050000, color: '#94A3B8' },
  { plan: 'Business', subscribers: 68, revenue: 5100000, color: '#2563EB' },
  { plan: 'Enterprise', subscribers: 32, revenue: 6400000, color: '#F97316' },
];

const PAYMENT_METHODS = [
  { method: 'Bank Transfer', percentage: 52, count: 74, icon: Landmark, color: '#2563EB' },
  { method: 'Card Payment', percentage: 35, count: 50, icon: CreditCard, color: '#10B981' },
  { method: 'USSD', percentage: 13, count: 18, icon: Smartphone, color: '#F97316' },
];

const TRANSACTIONS = [
  { id: 1, company: 'GIG Logistics', plan: 'Enterprise', amount: 200000, date: '2026-06-19', status: 'Paid', method: 'Bank Transfer' },
  { id: 2, company: 'Kwik Delivery', plan: 'Business', amount: 75000, date: '2026-06-19', status: 'Paid', method: 'Card' },
  { id: 3, company: 'ABC Transport Logistics', plan: 'Enterprise', amount: 200000, date: '2026-06-18', status: 'Paid', method: 'Bank Transfer' },
  { id: 4, company: 'Kobo360', plan: 'Business', amount: 75000, date: '2026-06-18', status: 'Pending', method: 'Bank Transfer' },
  { id: 5, company: 'Sendbox', plan: 'Business', amount: 75000, date: '2026-06-18', status: 'Paid', method: 'Card' },
  { id: 6, company: 'Red Star Express', plan: 'Enterprise', amount: 200000, date: '2026-06-17', status: 'Paid', method: 'Bank Transfer' },
  { id: 7, company: 'Dellyman', plan: 'Business', amount: 75000, date: '2026-06-17', status: 'Paid', method: 'USSD' },
  { id: 8, company: 'SwiftMove Lagos', plan: 'Starter', amount: 25000, date: '2026-06-17', status: 'Failed', method: 'Card' },
  { id: 9, company: 'CourierPlus', plan: 'Business', amount: 75000, date: '2026-06-16', status: 'Paid', method: 'Card' },
  { id: 10, company: 'Topship', plan: 'Starter', amount: 25000, date: '2026-06-16', status: 'Paid', method: 'USSD' },
  { id: 11, company: 'FastTrack Express', plan: 'Business', amount: 75000, date: '2026-06-15', status: 'Paid', method: 'Bank Transfer' },
  { id: 12, company: 'NaijaShip', plan: 'Enterprise', amount: 200000, date: '2026-06-15', status: 'Paid', method: 'Bank Transfer' },
  { id: 13, company: 'Metro Couriers', plan: 'Starter', amount: 25000, date: '2026-06-14', status: 'Pending', method: 'USSD' },
  { id: 14, company: 'Lagos Dispatch', plan: 'Business', amount: 75000, date: '2026-06-14', status: 'Paid', method: 'Card' },
  { id: 15, company: 'Abuja Express Delivery', plan: 'Starter', amount: 25000, date: '2026-06-13', status: 'Paid', method: 'Bank Transfer' },
];

const STATUS_STYLES = {
  Paid: { bg: '#10B98115', text: '#10B981', icon: CheckCircle2 },
  Pending: { bg: '#F59E0B15', text: '#F59E0B', icon: Clock },
  Failed: { bg: '#EF444415', text: '#EF4444', icon: XCircle },
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.05 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35 } },
};

export default function AdminBilling() {
  const maxPlanRevenue = Math.max(...REVENUE_BY_PLAN.map((p) => p.revenue));
  const totalRevenue = REVENUE_BY_PLAN.reduce((sum, p) => sum + p.revenue, 0);

  const formatDate = (dateStr) =>
    new Date(dateStr).toLocaleDateString('en-NG', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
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
          <h1 className="text-white text-2xl font-bold">Billing & Revenue</h1>
          <p className="text-[#94A3B8] text-sm mt-1">Platform revenue analytics and transaction management</p>
        </div>
        <button className="inline-flex items-center gap-2 bg-[#1E293B] hover:bg-[#334155] border border-[#334155] text-white px-4 py-2.5 rounded-lg text-sm font-medium transition-colors self-start sm:self-auto">
          <Download className="w-4 h-4" />
          Export Revenue Report
        </button>
      </motion.div>

      {/* Revenue overview cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {REVENUE_OVERVIEW.map((stat) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              variants={itemVariants}
              className="bg-[#1E293B] border border-[#334155] rounded-xl p-5 hover:border-[#475569] transition-colors"
            >
              <div className="flex items-start justify-between mb-3">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: `${stat.color}15` }}
                >
                  <Icon className="w-5 h-5" style={{ color: stat.color }} />
                </div>
                {stat.trend === 'up' && (
                  <span className="flex items-center gap-1 text-[#10B981] text-xs font-medium">
                    <ArrowUpRight className="w-3 h-3" />
                    {stat.change}
                  </span>
                )}
              </div>
              <p className="text-white text-2xl font-bold">{stat.value}</p>
              <p className="text-[#64748B] text-xs mt-1">{stat.label}</p>
            </motion.div>
          );
        })}
      </div>

      {/* Revenue by plan + Payment methods */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue by plan */}
        <motion.div
          variants={itemVariants}
          className="lg:col-span-2 bg-[#1E293B] border border-[#334155] rounded-xl p-5"
        >
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-white font-semibold">Revenue by Plan</h3>
              <p className="text-[#64748B] text-xs mt-1">Monthly recurring revenue breakdown</p>
            </div>
            <div className="flex items-center gap-1 text-[#64748B] text-xs">
              <BarChart3 className="w-4 h-4" />
              Total: {formatNaira(totalRevenue)}
            </div>
          </div>

          <div className="space-y-5">
            {REVENUE_BY_PLAN.map((plan) => {
              const pct = (plan.revenue / maxPlanRevenue) * 100;
              return (
                <div key={plan.plan}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <span
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: plan.color }}
                      />
                      <span className="text-[#CBD5E1] text-sm font-medium">{plan.plan}</span>
                      <span className="text-[#475569] text-xs">
                        ({plan.subscribers} subscribers)
                      </span>
                    </div>
                    <span className="text-white text-sm font-semibold">
                      {formatNaira(plan.revenue)}
                    </span>
                  </div>
                  <div className="h-3 bg-[#0F172A] rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ delay: 0.3, duration: 0.8, ease: 'easeOut' }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: plan.color }}
                    />
                  </div>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-[#475569] text-xs">
                      {formatNaira(PRICING_PLANS.find((p) => p.name === plan.plan)?.price || 0)}/company/mo
                    </span>
                    <span className="text-[#475569] text-xs">
                      {((plan.revenue / totalRevenue) * 100).toFixed(1)}% of total
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Plan summary cards */}
          <div className="grid grid-cols-3 gap-3 mt-6 pt-5 border-t border-[#334155]">
            {PRICING_PLANS.map((plan) => (
              <div
                key={plan.id}
                className="bg-[#0F172A] border border-[#334155]/50 rounded-lg p-3 text-center"
              >
                <p className="text-[#CBD5E1] text-xs font-medium">{plan.name}</p>
                <p className="text-white text-sm font-bold mt-1">{formatNaira(plan.price)}</p>
                <p className="text-[#475569] text-xs">/month</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Payment methods */}
        <motion.div
          variants={itemVariants}
          className="bg-[#1E293B] border border-[#334155] rounded-xl p-5"
        >
          <h3 className="text-white font-semibold mb-1">Payment Methods</h3>
          <p className="text-[#64748B] text-xs mb-5">Distribution across 142 subscribers</p>

          <div className="space-y-4">
            {PAYMENT_METHODS.map((pm) => {
              const Icon = pm.icon;
              return (
                <div key={pm.method}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2.5">
                      <div
                        className="w-8 h-8 rounded-lg flex items-center justify-center"
                        style={{ backgroundColor: `${pm.color}15` }}
                      >
                        <Icon className="w-4 h-4" style={{ color: pm.color }} />
                      </div>
                      <div>
                        <p className="text-[#CBD5E1] text-sm">{pm.method}</p>
                        <p className="text-[#475569] text-xs">{pm.count} companies</p>
                      </div>
                    </div>
                    <span className="text-white text-lg font-bold">{pm.percentage}%</span>
                  </div>
                  <div className="h-2 bg-[#0F172A] rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${pm.percentage}%` }}
                      transition={{ delay: 0.4, duration: 0.7, ease: 'easeOut' }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: pm.color }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Total */}
          <div className="mt-5 pt-4 border-t border-[#334155]">
            <div className="flex items-center justify-between">
              <span className="text-[#94A3B8] text-sm">Total Active</span>
              <span className="text-white font-bold">142 subscriptions</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Recent transactions */}
      <motion.div
        variants={itemVariants}
        className="bg-[#1E293B] border border-[#334155] rounded-xl overflow-hidden"
      >
        <div className="p-5 border-b border-[#334155] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h3 className="text-white font-semibold">Recent Transactions</h3>
            <p className="text-[#64748B] text-xs mt-1">Latest subscription payments</p>
          </div>
          <div className="flex items-center gap-2">
            {Object.entries(STATUS_STYLES).map(([status, style]) => {
              const count = TRANSACTIONS.filter((t) => t.status === status).length;
              return (
                <span
                  key={status}
                  className="inline-flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full"
                  style={{ backgroundColor: style.bg, color: style.text }}
                >
                  {status} ({count})
                </span>
              );
            })}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#334155]">
                <th className="text-left text-[#64748B] text-xs font-medium px-5 py-3">Company</th>
                <th className="text-left text-[#64748B] text-xs font-medium px-5 py-3">Plan</th>
                <th className="text-left text-[#64748B] text-xs font-medium px-5 py-3 hidden md:table-cell">Method</th>
                <th className="text-left text-[#64748B] text-xs font-medium px-5 py-3">Amount</th>
                <th className="text-left text-[#64748B] text-xs font-medium px-5 py-3 hidden lg:table-cell">Date</th>
                <th className="text-left text-[#64748B] text-xs font-medium px-5 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {TRANSACTIONS.map((tx) => {
                const statusStyle = STATUS_STYLES[tx.status];
                const StatusIcon = statusStyle.icon;
                return (
                  <tr
                    key={tx.id}
                    className="border-b border-[#334155]/50 last:border-0 hover:bg-[#334155]/20 transition-colors"
                  >
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-2.5">
                        <Building2 className="w-4 h-4 text-[#64748B] flex-shrink-0" />
                        <span className="text-white text-sm font-medium">{tx.company}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3.5">
                      <span
                        className="inline-block text-xs font-medium px-2.5 py-1 rounded-full"
                        style={{
                          backgroundColor:
                            tx.plan === 'Enterprise'
                              ? '#F9731615'
                              : tx.plan === 'Business'
                              ? '#2563EB15'
                              : '#64748B15',
                          color:
                            tx.plan === 'Enterprise'
                              ? '#F97316'
                              : tx.plan === 'Business'
                              ? '#2563EB'
                              : '#94A3B8',
                        }}
                      >
                        {tx.plan}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 hidden md:table-cell">
                      <span className="text-[#94A3B8] text-sm">{tx.method}</span>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="text-white text-sm font-medium">
                        {formatNaira(tx.amount)}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 hidden lg:table-cell">
                      <div className="flex items-center gap-1.5 text-[#94A3B8] text-sm">
                        <Calendar className="w-3.5 h-3.5" />
                        {formatDate(tx.date)}
                      </div>
                    </td>
                    <td className="px-5 py-3.5">
                      <span
                        className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full"
                        style={{ backgroundColor: statusStyle.bg, color: statusStyle.text }}
                      >
                        <StatusIcon className="w-3 h-3" />
                        {tx.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="px-5 py-3 border-t border-[#334155] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <span className="text-[#64748B] text-xs">
            Showing {TRANSACTIONS.length} most recent transactions
          </span>
          <div className="flex items-center gap-4 text-xs">
            <span className="text-[#64748B]">
              Total displayed:{' '}
              <span className="text-white font-medium">
                {formatNaira(TRANSACTIONS.reduce((sum, t) => sum + t.amount, 0))}
              </span>
            </span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
