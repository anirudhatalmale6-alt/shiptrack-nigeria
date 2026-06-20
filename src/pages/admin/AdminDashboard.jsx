import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Building2,
  Package,
  DollarSign,
  Server,
  TrendingUp,
  Star,
  Activity,
  Clock,
  Database,
  MessageSquare,
  Mail,
  ArrowUpRight,
  Users,
  Zap,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { LOGISTICS_COMPANIES, PLATFORM_STATS, formatNaira } from '@/data/trackingData';

const STAT_CARDS = [
  {
    label: 'Total Companies',
    value: '156',
    change: '+12 this month',
    trend: 'up',
    icon: Building2,
    color: '#2563EB',
    bgColor: '#2563EB',
  },
  {
    label: 'Active Shipments',
    value: '43.8K',
    change: '+8.2% vs last week',
    trend: 'up',
    icon: Package,
    color: '#F97316',
    bgColor: '#F97316',
  },
  {
    label: 'Monthly Revenue',
    value: '₦45.2M',
    change: '+12.3% MoM',
    trend: 'up',
    icon: DollarSign,
    color: '#10B981',
    bgColor: '#10B981',
  },
  {
    label: 'Platform Uptime',
    value: '99.97%',
    change: 'Last 30 days',
    trend: 'stable',
    icon: Server,
    color: '#8B5CF6',
    bgColor: '#8B5CF6',
  },
];

const DAILY_REGISTRATIONS = [
  { day: 'Mon', count: 4 },
  { day: 'Tue', count: 7 },
  { day: 'Wed', count: 3 },
  { day: 'Thu', count: 9 },
  { day: 'Fri', count: 6 },
  { day: 'Sat', count: 2 },
  { day: 'Sun', count: 5 },
];

const RECENT_ACTIVITY = [
  { id: 1, text: 'GIG Logistics upgraded to Enterprise plan', time: '5 min ago', type: 'upgrade', icon: TrendingUp },
  { id: 2, text: 'Kwik Delivery registered 5 new agents', time: '12 min ago', type: 'agents', icon: Users },
  { id: 3, text: 'Sendbox processed 500 shipments today', time: '28 min ago', type: 'shipments', icon: Package },
  { id: 4, text: 'New company registered: SwiftMove Lagos', time: '45 min ago', type: 'new', icon: Building2 },
  { id: 5, text: 'Red Star Express payment received - ₦200,000', time: '1 hr ago', type: 'payment', icon: DollarSign },
  { id: 6, text: 'CourierPlus API integration activated', time: '1.5 hrs ago', type: 'api', icon: Zap },
  { id: 7, text: 'Topship reached 4.5 star average rating', time: '2 hrs ago', type: 'rating', icon: Star },
  { id: 8, text: 'System maintenance completed successfully', time: '3 hrs ago', type: 'system', icon: Server },
  { id: 9, text: 'FastTrack Logistics completed onboarding', time: '4 hrs ago', type: 'new', icon: CheckCircle2 },
  { id: 10, text: 'Platform hit 2.45M total shipments processed', time: '5 hrs ago', type: 'milestone', icon: Activity },
];

const SYSTEM_HEALTH = [
  { name: 'API Response Time', value: '45ms', status: 'healthy', icon: Activity },
  { name: 'Database', value: 'Healthy', status: 'healthy', icon: Database },
  { name: 'SMS Gateway', value: 'Active', status: 'healthy', icon: MessageSquare },
  { name: 'Email Service', value: 'Active', status: 'healthy', icon: Mail },
];

const COMPANY_PLANS = {
  gig: 'Enterprise',
  kwik: 'Business',
  sendbox: 'Business',
  topship: 'Starter',
  redstar: 'Enterprise',
  courierplus: 'Business',
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function AdminDashboard() {
  const maxReg = Math.max(...DAILY_REGISTRATIONS.map((d) => d.count));

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Page title */}
      <motion.div variants={itemVariants} className="flex items-center justify-between">
        <div>
          <h1 className="text-white text-2xl font-bold">Platform Overview</h1>
          <p className="text-[#94A3B8] text-sm mt-1">
            Monitor all logistics companies and platform performance
          </p>
        </div>
        <div className="hidden md:flex items-center gap-2 text-[#64748B] text-sm">
          <Clock className="w-4 h-4" />
          Last updated: just now
        </div>
      </motion.div>

      {/* Stats cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {STAT_CARDS.map((stat, idx) => {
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
                  style={{ backgroundColor: `${stat.bgColor}15` }}
                >
                  <Icon className="w-5 h-5" style={{ color: stat.color }} />
                </div>
                {stat.trend === 'up' && (
                  <span className="flex items-center gap-1 text-[#10B981] text-xs font-medium">
                    <ArrowUpRight className="w-3 h-3" />
                    {stat.change.includes('%') ? stat.change.match(/[\d.]+%/)[0] : ''}
                  </span>
                )}
              </div>
              <p className="text-white text-2xl font-bold">{stat.value}</p>
              <p className="text-[#64748B] text-xs mt-1">{stat.change}</p>
            </motion.div>
          );
        })}
      </div>

      {/* Chart + Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Registration chart */}
        <motion.div
          variants={itemVariants}
          className="lg:col-span-1 bg-[#1E293B] border border-[#334155] rounded-xl p-5"
        >
          <h3 className="text-white font-semibold mb-1">New Registrations</h3>
          <p className="text-[#64748B] text-xs mb-5">This week</p>

          <div className="flex items-end justify-between gap-2 h-40">
            {DAILY_REGISTRATIONS.map((day, idx) => {
              const height = (day.count / maxReg) * 100;
              return (
                <div key={day.day} className="flex-1 flex flex-col items-center gap-2">
                  <span className="text-[#94A3B8] text-xs font-medium">{day.count}</span>
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${height}%` }}
                    transition={{ delay: 0.3 + idx * 0.05, duration: 0.5, ease: 'easeOut' }}
                    className="w-full rounded-t-md"
                    style={{
                      backgroundColor: day.count === maxReg ? '#F97316' : '#2563EB',
                      minHeight: '8px',
                    }}
                  />
                  <span className="text-[#64748B] text-xs">{day.day}</span>
                </div>
              );
            })}
          </div>

          <div className="mt-4 pt-4 border-t border-[#334155] flex items-center justify-between">
            <span className="text-[#94A3B8] text-xs">Total this week</span>
            <span className="text-white text-sm font-semibold">
              {DAILY_REGISTRATIONS.reduce((sum, d) => sum + d.count, 0)} companies
            </span>
          </div>
        </motion.div>

        {/* Recent activity */}
        <motion.div
          variants={itemVariants}
          className="lg:col-span-2 bg-[#1E293B] border border-[#334155] rounded-xl p-5"
        >
          <h3 className="text-white font-semibold mb-4">Recent Activity</h3>
          <div className="space-y-1 max-h-[320px] overflow-y-auto pr-1 custom-scrollbar">
            {RECENT_ACTIVITY.map((item) => {
              const Icon = item.icon;
              const colors = {
                upgrade: '#F97316',
                agents: '#2563EB',
                shipments: '#8B5CF6',
                new: '#10B981',
                payment: '#10B981',
                api: '#2563EB',
                rating: '#F59E0B',
                system: '#6366F1',
                milestone: '#F97316',
              };
              const color = colors[item.type] || '#2563EB';

              return (
                <div
                  key={item.id}
                  className="flex items-start gap-3 p-2.5 rounded-lg hover:bg-[#334155]/30 transition-colors"
                >
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ backgroundColor: `${color}15` }}
                  >
                    <Icon className="w-4 h-4" style={{ color }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[#CBD5E1] text-sm">{item.text}</p>
                    <p className="text-[#475569] text-xs mt-0.5">{item.time}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* Top companies + System health */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Top companies table */}
        <motion.div
          variants={itemVariants}
          className="lg:col-span-2 bg-[#1E293B] border border-[#334155] rounded-xl overflow-hidden"
        >
          <div className="p-5 border-b border-[#334155]">
            <h3 className="text-white font-semibold">Top Companies</h3>
            <p className="text-[#64748B] text-xs mt-1">By active shipments</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#334155]">
                  <th className="text-left text-[#64748B] text-xs font-medium px-5 py-3">Company</th>
                  <th className="text-left text-[#64748B] text-xs font-medium px-5 py-3">Shipments</th>
                  <th className="text-left text-[#64748B] text-xs font-medium px-5 py-3">Agents</th>
                  <th className="text-left text-[#64748B] text-xs font-medium px-5 py-3">Rating</th>
                  <th className="text-left text-[#64748B] text-xs font-medium px-5 py-3">Plan</th>
                </tr>
              </thead>
              <tbody>
                {[...LOGISTICS_COMPANIES]
                  .sort((a, b) => b.activeShipments - a.activeShipments)
                  .map((company) => (
                    <tr
                      key={company.id}
                      className="border-b border-[#334155]/50 last:border-0 hover:bg-[#334155]/20 transition-colors"
                    >
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-3">
                          <span className="text-xl">{company.logo}</span>
                          <div>
                            <p className="text-white text-sm font-medium">{company.name}</p>
                            <p className="text-[#64748B] text-xs">{company.code}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-3">
                        <span className="text-[#CBD5E1] text-sm">
                          {company.activeShipments.toLocaleString()}
                        </span>
                      </td>
                      <td className="px-5 py-3">
                        <span className="text-[#CBD5E1] text-sm">{company.agents}</span>
                      </td>
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-1">
                          <Star className="w-3.5 h-3.5 text-[#F59E0B] fill-[#F59E0B]" />
                          <span className="text-[#CBD5E1] text-sm">{company.rating}</span>
                        </div>
                      </td>
                      <td className="px-5 py-3">
                        <span
                          className="inline-block text-xs font-medium px-2.5 py-1 rounded-full"
                          style={{
                            backgroundColor:
                              COMPANY_PLANS[company.id] === 'Enterprise'
                                ? '#F9731615'
                                : COMPANY_PLANS[company.id] === 'Business'
                                ? '#2563EB15'
                                : '#64748B15',
                            color:
                              COMPANY_PLANS[company.id] === 'Enterprise'
                                ? '#F97316'
                                : COMPANY_PLANS[company.id] === 'Business'
                                ? '#2563EB'
                                : '#94A3B8',
                          }}
                        >
                          {COMPANY_PLANS[company.id]}
                        </span>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* System health */}
        <motion.div
          variants={itemVariants}
          className="bg-[#1E293B] border border-[#334155] rounded-xl p-5"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-semibold">System Health</h3>
            <span className="flex items-center gap-1.5 text-[#10B981] text-xs font-medium">
              <span className="w-2 h-2 bg-[#10B981] rounded-full animate-pulse" />
              All Systems Operational
            </span>
          </div>

          <div className="space-y-3">
            {SYSTEM_HEALTH.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.name}
                  className="flex items-center justify-between p-3 bg-[#0F172A] rounded-lg border border-[#334155]/50"
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-4 h-4 text-[#94A3B8]" />
                    <span className="text-[#CBD5E1] text-sm">{item.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[#10B981] text-sm font-medium">{item.value}</span>
                    <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-4 pt-4 border-t border-[#334155]">
            <div className="flex items-center justify-between text-xs">
              <span className="text-[#64748B]">Uptime (30d)</span>
              <span className="text-[#10B981] font-semibold">99.97%</span>
            </div>
            <div className="mt-2 h-2 bg-[#0F172A] rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: '99.97%' }}
                transition={{ delay: 0.5, duration: 1, ease: 'easeOut' }}
                className="h-full bg-[#10B981] rounded-full"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
