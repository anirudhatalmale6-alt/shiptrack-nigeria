import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  BarChart3,
  TrendingUp,
  Clock,
  CheckCircle,
  DollarSign,
  Download,
  Calendar,
  Package,
  ArrowRight,
  Truck,
  AlertCircle,
  Timer,
} from 'lucide-react';
import {
  generateSampleShipments,
  SHIPMENT_STATUSES,
  formatNaira,
} from '@/data/trackingData';

const DATE_RANGES = ['Today', 'This Week', 'This Month', 'Custom'];

const WEEKLY_VOLUMES = [
  { day: 'Mon', count: 42 },
  { day: 'Tue', count: 58 },
  { day: 'Wed', count: 35 },
  { day: 'Thu', count: 67 },
  { day: 'Fri', count: 72 },
  { day: 'Sat', count: 51 },
  { day: 'Sun', count: 28 },
];

const REVENUE_BY_SERVICE = [
  { type: 'Standard', amount: 1250000, pct: 40 },
  { type: 'Express', amount: 937500, pct: 30 },
  { type: 'Same Day', amount: 625000, pct: 20 },
  { type: 'International', amount: 312500, pct: 10 },
];

const TOP_ROUTES = [
  { origin: 'Lagos', destination: 'Abuja', count: 245, avgTime: '1.8 days', revenue: 1450000 },
  { origin: 'Lagos', destination: 'Port Harcourt', count: 189, avgTime: '2.1 days', revenue: 1120000 },
  { origin: 'Abuja', destination: 'Kano', count: 156, avgTime: '1.5 days', revenue: 890000 },
  { origin: 'Lagos', destination: 'Ibadan', count: 134, avgTime: '0.5 days', revenue: 620000 },
  { origin: 'Port Harcourt', destination: 'Enugu', count: 98, avgTime: '1.2 days', revenue: 540000 },
];

const OVERVIEW_STATS = [
  { label: 'Total Shipments', value: '1,248', icon: Package, color: 'text-primary', bg: 'bg-blue-50', trend: '+12.5%' },
  { label: 'Revenue', value: '₦3.1M', icon: DollarSign, color: 'text-success', bg: 'bg-emerald-50', trend: '+8.2%' },
  { label: 'Avg Delivery Time', value: '1.8 days', icon: Timer, color: 'text-secondary', bg: 'bg-orange-50', trend: '-0.3 days' },
  { label: 'On-Time Rate', value: '94.7%', icon: CheckCircle, color: 'text-purple-500', bg: 'bg-purple-50', trend: '+2.1%' },
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.06, duration: 0.4, ease: 'easeOut' },
  }),
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
};

function BarChart({ data }) {
  const maxCount = Math.max(...data.map((d) => d.count));

  return (
    <div className="flex items-end justify-between gap-3 h-52 px-2">
      {data.map((item, i) => {
        const heightPct = (item.count / maxCount) * 100;
        return (
          <div key={item.day} className="flex-1 flex flex-col items-center gap-2">
            <span className="text-xs font-semibold text-gray-700">{item.count}</span>
            <motion.div
              className="w-full rounded-t-lg bg-primary hover:bg-primary-dark transition-colors cursor-default"
              initial={{ height: 0 }}
              animate={{ height: `${heightPct}%` }}
              transition={{ delay: i * 0.08, duration: 0.5, ease: 'easeOut' }}
            />
            <span className="text-xs text-gray-500 font-medium">{item.day}</span>
          </div>
        );
      })}
    </div>
  );
}

function StatusDistribution() {
  const statuses = [
    { key: 'DELIVERED', pct: 42, color: 'bg-green-500' },
    { key: 'IN_TRANSIT', pct: 22, color: 'bg-yellow-500' },
    { key: 'PENDING', pct: 14, color: 'bg-gray-400' },
    { key: 'OUT_FOR_DELIVERY', pct: 10, color: 'bg-orange-500' },
    { key: 'AT_HUB', pct: 7, color: 'bg-purple-500' },
    { key: 'RETURNED', pct: 3, color: 'bg-red-500' },
    { key: 'ON_HOLD', pct: 2, color: 'bg-amber-500' },
  ];

  return (
    <div className="space-y-3">
      {/* Segmented bar */}
      <div className="flex rounded-full overflow-hidden h-4">
        {statuses.map((s) => (
          <motion.div
            key={s.key}
            className={`${s.color} relative group`}
            initial={{ width: 0 }}
            animate={{ width: `${s.pct}%` }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          />
        ))}
      </div>
      {/* Legend */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {statuses.map((s) => (
          <div key={s.key} className="flex items-center gap-2 text-sm">
            <span className={`w-3 h-3 rounded-full ${s.color}`} />
            <span className="text-gray-600">{SHIPMENT_STATUSES[s.key]?.label || s.key}</span>
            <span className="font-semibold text-gray-800 ml-auto">{s.pct}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function DeliveryPerformance() {
  const onTime = 94.7;
  const late = 5.3;
  const circumference = 2 * Math.PI * 45;
  const onTimeArc = (onTime / 100) * circumference;

  return (
    <div className="flex flex-col sm:flex-row items-center gap-8">
      {/* Pie-like ring */}
      <div className="relative w-36 h-36 flex-shrink-0">
        <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
          <circle cx="50" cy="50" r="45" fill="none" stroke="#E5E7EB" strokeWidth="10" />
          <motion.circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="#10B981"
            strokeWidth="10"
            strokeDasharray={circumference}
            strokeLinecap="round"
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: circumference - onTimeArc }}
            transition={{ duration: 1, ease: 'easeOut' }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-bold text-gray-900">{onTime}%</span>
          <span className="text-xs text-gray-500">On-time</span>
        </div>
      </div>

      {/* Breakdown */}
      <div className="space-y-3 flex-1">
        <div className="flex items-center justify-between p-3 bg-emerald-50 rounded-lg">
          <div className="flex items-center gap-2">
            <CheckCircle size={16} className="text-success" />
            <span className="text-sm font-medium text-gray-700">On-Time Deliveries</span>
          </div>
          <span className="font-bold text-success">{onTime}%</span>
        </div>
        <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
          <div className="flex items-center gap-2">
            <AlertCircle size={16} className="text-danger" />
            <span className="text-sm font-medium text-gray-700">Late Deliveries</span>
          </div>
          <span className="font-bold text-danger">{late}%</span>
        </div>
        <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
          <div className="flex items-center gap-2">
            <Clock size={16} className="text-primary" />
            <span className="text-sm font-medium text-gray-700">Avg Delivery Time</span>
          </div>
          <span className="font-bold text-primary">1.8 days</span>
        </div>
      </div>
    </div>
  );
}

export default function Reports() {
  const [activeRange, setActiveRange] = useState('This Month');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Reports & Analytics</h1>
          <p className="text-gray-500 mt-1">Track performance, revenue, and delivery metrics</p>
        </div>
        <button className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-white font-medium rounded-lg hover:bg-primary-dark transition-colors shadow-sm">
          <Download size={18} />
          Export Report
        </button>
      </div>

      {/* Date Range Selector */}
      <div className="flex items-center gap-2 bg-white rounded-xl border border-gray-200 p-1.5 w-fit">
        {DATE_RANGES.map((range) => (
          <button
            key={range}
            onClick={() => setActiveRange(range)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeRange === range
                ? 'bg-primary text-white shadow-sm'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            {range}
          </button>
        ))}
      </div>

      {/* Overview Stats */}
      <motion.div
        className="grid grid-cols-2 lg:grid-cols-4 gap-4"
        variants={stagger}
        initial="hidden"
        animate="visible"
      >
        {OVERVIEW_STATS.map((stat, i) => (
          <motion.div
            key={stat.label}
            variants={fadeUp}
            custom={i}
            className="bg-white rounded-xl border border-gray-200 p-5"
          >
            <div className="flex items-center justify-between mb-3">
              <div className={`w-10 h-10 ${stat.bg} rounded-lg flex items-center justify-center`}>
                <stat.icon size={20} className={stat.color} />
              </div>
              <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
                stat.trend.startsWith('+') ? 'text-success bg-emerald-50' : 'text-primary bg-blue-50'
              }`}>
                {stat.trend}
              </span>
            </div>
            <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
            <p className="text-sm text-gray-500 mt-0.5">{stat.label}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Shipment Volume Chart */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0}
          className="bg-white rounded-xl border border-gray-200 p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Shipment Volume</h3>
              <p className="text-sm text-gray-500 mt-0.5">Last 7 days</p>
            </div>
            <div className="flex items-center gap-1.5 text-sm text-success font-medium">
              <TrendingUp size={16} />
              +12.5%
            </div>
          </div>
          <BarChart data={WEEKLY_VOLUMES} />
        </motion.div>

        {/* Delivery Performance */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={1}
          className="bg-white rounded-xl border border-gray-200 p-6"
        >
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Delivery Performance</h3>
            <p className="text-sm text-gray-500 mt-0.5">On-time vs late analysis</p>
          </div>
          <DeliveryPerformance />
        </motion.div>
      </div>

      {/* Revenue Breakdown */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        custom={2}
        className="bg-white rounded-xl border border-gray-200 p-6"
      >
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Revenue by Service Type</h3>
          <p className="text-sm text-gray-500 mt-0.5">Breakdown of revenue across delivery tiers</p>
        </div>
        <div className="space-y-4">
          {REVENUE_BY_SERVICE.map((item, i) => (
            <div key={item.type} className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">{item.type}</span>
                <div className="flex items-center gap-3">
                  <span className="text-sm text-gray-500">{formatNaira(item.amount)}</span>
                  <span className="text-sm font-semibold text-gray-900 w-12 text-right">{item.pct}%</span>
                </div>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-3">
                <motion.div
                  className={`h-3 rounded-full ${
                    i === 0 ? 'bg-primary' : i === 1 ? 'bg-secondary' : i === 2 ? 'bg-success' : 'bg-purple-500'
                  }`}
                  initial={{ width: 0 }}
                  animate={{ width: `${item.pct}%` }}
                  transition={{ delay: i * 0.1, duration: 0.6, ease: 'easeOut' }}
                />
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Top Routes */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        custom={3}
        className="bg-white rounded-xl border border-gray-200 p-6"
      >
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Top Routes</h3>
          <p className="text-sm text-gray-500 mt-0.5">Most popular delivery corridors</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-gray-500 font-medium">Route</th>
                <th className="text-left py-3 px-4 text-gray-500 font-medium">Shipments</th>
                <th className="text-left py-3 px-4 text-gray-500 font-medium">Avg Time</th>
                <th className="text-right py-3 px-4 text-gray-500 font-medium">Revenue</th>
              </tr>
            </thead>
            <tbody>
              {TOP_ROUTES.map((route, i) => (
                <tr key={i} className="border-b border-gray-100 last:border-0 hover:bg-gray-50 transition-colors">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2 font-medium text-gray-800">
                      {route.origin}
                      <ArrowRight size={14} className="text-gray-400" />
                      {route.destination}
                    </div>
                  </td>
                  <td className="py-3 px-4 text-gray-700">{route.count}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-1.5 text-gray-700">
                      <Clock size={13} className="text-primary" />
                      {route.avgTime}
                    </div>
                  </td>
                  <td className="py-3 px-4 text-right font-semibold text-gray-900">
                    {formatNaira(route.revenue)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Status Distribution */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        custom={4}
        className="bg-white rounded-xl border border-gray-200 p-6"
      >
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Status Distribution</h3>
          <p className="text-sm text-gray-500 mt-0.5">Current breakdown of all shipments by status</p>
        </div>
        <StatusDistribution />
      </motion.div>
    </div>
  );
}
