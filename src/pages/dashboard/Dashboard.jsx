import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Package,
  Truck,
  CheckCircle2,
  Clock,
  TrendingUp,
  TrendingDown,
  PlusCircle,
  Printer,
  BarChart3,
  Users,
  Eye,
  ArrowUpRight,
  Timer,
  AlertTriangle,
  CalendarDays,
} from 'lucide-react';
import {
  generateSampleShipments,
  SHIPMENT_STATUSES,
  formatNaira,
  formatDate,
} from '@/data/trackingData';

const STAT_CARDS = [
  {
    label: "Today's Shipments",
    value: '142',
    change: '+8.3%',
    changeLabel: 'from yesterday',
    trend: 'up',
    icon: Package,
    iconBg: 'bg-blue-50',
    iconColor: 'text-primary',
  },
  {
    label: 'In Transit',
    value: '89',
    change: 'active right now',
    changeLabel: '',
    trend: 'neutral',
    icon: Truck,
    iconBg: 'bg-yellow-50',
    iconColor: 'text-warning',
  },
  {
    label: 'Delivered Today',
    value: '48',
    change: '96%',
    changeLabel: 'on-time',
    trend: 'up',
    icon: CheckCircle2,
    iconBg: 'bg-green-50',
    iconColor: 'text-success',
  },
  {
    label: 'Pending Pickup',
    value: '23',
    change: 'needs attention',
    changeLabel: '',
    trend: 'warning',
    icon: Clock,
    iconBg: 'bg-orange-50',
    iconColor: 'text-secondary',
  },
];

const STATUS_BAR_DATA = [
  { key: 'PENDING', count: 23 },
  { key: 'PICKED_UP', count: 18 },
  { key: 'IN_TRANSIT', count: 89 },
  { key: 'AT_HUB', count: 31 },
  { key: 'OUT_FOR_DELIVERY', count: 42 },
  { key: 'DELIVERED', count: 48 },
];

const REVENUE_DATA = [
  { day: 'Mon', amount: 2450000 },
  { day: 'Tue', amount: 3120000 },
  { day: 'Wed', amount: 2890000 },
  { day: 'Thu', amount: 3560000 },
  { day: 'Fri', amount: 4210000 },
  { day: 'Sat', amount: 3780000 },
  { day: 'Sun', amount: 1950000 },
];

const QUICK_ACTIONS = [
  { label: 'Create Shipment', icon: PlusCircle, path: '/dashboard/shipments/new', variant: 'primary' },
  { label: 'Print Labels', icon: Printer, path: '#', variant: 'default' },
  { label: 'View Reports', icon: BarChart3, path: '/dashboard/reports', variant: 'default' },
  { label: 'Manage Agents', icon: Users, path: '/dashboard/agents', variant: 'default' },
];

const fadeUp = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
};

export default function Dashboard() {
  const shipments = useMemo(() => generateSampleShipments(25), []);
  const recentShipments = shipments.slice(0, 10);
  const totalStatusCount = STATUS_BAR_DATA.reduce((s, d) => s + d.count, 0);
  const maxRevenue = Math.max(...REVENUE_DATA.map((d) => d.amount));

  const today = new Date().toLocaleDateString('en-NG', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <motion.div
        {...fadeUp}
        transition={{ duration: 0.4 }}
        className="bg-gradient-to-r from-primary to-blue-700 rounded-2xl p-6 sm:p-8 text-white"
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold">Welcome back, Adebayo</h1>
            <p className="text-blue-100 mt-1 flex items-center gap-2 text-sm">
              <CalendarDays className="w-4 h-4" />
              {today}
            </p>
          </div>
          <Link
            to="/dashboard/shipments/new"
            className="inline-flex items-center gap-2 bg-white text-primary font-semibold px-5 py-2.5 rounded-xl hover:bg-blue-50 transition-colors text-sm self-start"
          >
            <PlusCircle className="w-4 h-4" />
            New Shipment
          </Link>
        </div>
      </motion.div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {STAT_CARDS.map((card, idx) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.label}
              {...fadeUp}
              transition={{ duration: 0.4, delay: 0.05 * idx }}
              className="bg-white rounded-xl border border-gray-100 p-5 card-hover"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-gray-500 font-medium">{card.label}</p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">{card.value}</p>
                </div>
                <div className={`w-11 h-11 ${card.iconBg} rounded-xl flex items-center justify-center flex-shrink-0`}>
                  <Icon className={`w-5 h-5 ${card.iconColor}`} />
                </div>
              </div>
              <div className="mt-3 flex items-center gap-1.5">
                {card.trend === 'up' && <TrendingUp className="w-4 h-4 text-success" />}
                {card.trend === 'warning' && <AlertTriangle className="w-4 h-4 text-secondary" />}
                <span
                  className={`text-xs font-semibold ${
                    card.trend === 'up'
                      ? 'text-success'
                      : card.trend === 'warning'
                      ? 'text-secondary'
                      : 'text-gray-500'
                  }`}
                >
                  {card.change}
                </span>
                {card.changeLabel && (
                  <span className="text-xs text-gray-400">{card.changeLabel}</span>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Shipment Status Breakdown */}
      <motion.div
        {...fadeUp}
        transition={{ duration: 0.4, delay: 0.2 }}
        className="bg-white rounded-xl border border-gray-100 p-5"
      >
        <h3 className="text-sm font-semibold text-gray-900 mb-4">Shipment Status Breakdown</h3>
        {/* Horizontal Bar */}
        <div className="flex rounded-full overflow-hidden h-5 mb-4">
          {STATUS_BAR_DATA.map((item) => {
            const pct = (item.count / totalStatusCount) * 100;
            const status = SHIPMENT_STATUSES[item.key];
            const dotColor = status?.dot || 'bg-gray-400';
            return (
              <div
                key={item.key}
                className={`${dotColor} relative group transition-all`}
                style={{ width: `${pct}%` }}
                title={`${status?.label}: ${item.count}`}
              >
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-10">
                  {status?.label}: {item.count}
                </div>
              </div>
            );
          })}
        </div>
        {/* Legend */}
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          {STATUS_BAR_DATA.map((item) => {
            const status = SHIPMENT_STATUSES[item.key];
            return (
              <div key={item.key} className="flex items-center gap-2 text-xs">
                <span className={`w-2.5 h-2.5 rounded-full ${status?.dot}`} />
                <span className="text-gray-600">
                  {status?.label} <span className="font-semibold text-gray-800">{item.count}</span>
                </span>
              </div>
            );
          })}
        </div>
      </motion.div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Recent Shipments Table */}
        <motion.div
          {...fadeUp}
          transition={{ duration: 0.4, delay: 0.25 }}
          className="xl:col-span-2 bg-white rounded-xl border border-gray-100"
        >
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
            <h3 className="text-sm font-semibold text-gray-900">Recent Shipments</h3>
            <Link
              to="/dashboard/shipments"
              className="text-xs font-semibold text-primary hover:text-primary-dark transition-colors flex items-center gap-1"
            >
              View All <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-50">
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-5 py-3">
                    Tracking #
                  </th>
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-5 py-3">
                    Destination
                  </th>
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-5 py-3">
                    Status
                  </th>
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-5 py-3 hidden sm:table-cell">
                    Date
                  </th>
                  <th className="text-right text-xs font-semibold text-gray-500 uppercase tracking-wider px-5 py-3">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {recentShipments.map((shipment) => {
                  const status = SHIPMENT_STATUSES[shipment.status];
                  return (
                    <tr key={shipment.id} className="hover:bg-gray-50/60 transition-colors">
                      <td className="px-5 py-3">
                        <span className="text-sm font-mono font-semibold text-gray-900">
                          {shipment.trackingNumber}
                        </span>
                      </td>
                      <td className="px-5 py-3">
                        <span className="text-sm text-gray-600">{shipment.destination}</span>
                      </td>
                      <td className="px-5 py-3">
                        <span className={`status-badge ${status?.color || ''}`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${status?.dot || ''}`} />
                          {status?.label || shipment.status}
                        </span>
                      </td>
                      <td className="px-5 py-3 hidden sm:table-cell">
                        <span className="text-sm text-gray-500">{formatDate(shipment.createdAt)}</span>
                      </td>
                      <td className="px-5 py-3 text-right">
                        <Link
                          to={`/dashboard/shipments/${shipment.id}`}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:text-primary-dark transition-colors"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          View
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <motion.div
            {...fadeUp}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="bg-white rounded-xl border border-gray-100 p-5"
          >
            <h3 className="text-sm font-semibold text-gray-900 mb-4">Quick Actions</h3>
            <div className="grid grid-cols-2 gap-3">
              {QUICK_ACTIONS.map((action) => {
                const Icon = action.icon;
                const isPrimary = action.variant === 'primary';
                return (
                  <Link
                    key={action.label}
                    to={action.path}
                    className={`flex flex-col items-center gap-2 p-4 rounded-xl text-center transition-colors ${
                      isPrimary
                        ? 'bg-primary text-white hover:bg-primary-dark'
                        : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <Icon className={`w-5 h-5 ${isPrimary ? 'text-white' : 'text-gray-500'}`} />
                    <span className="text-xs font-semibold">{action.label}</span>
                  </Link>
                );
              })}
            </div>
          </motion.div>

          {/* Delivery Performance */}
          <motion.div
            {...fadeUp}
            transition={{ duration: 0.4, delay: 0.35 }}
            className="bg-white rounded-xl border border-gray-100 p-5"
          >
            <h3 className="text-sm font-semibold text-gray-900 mb-4">Delivery Performance</h3>
            <div className="space-y-4">
              {/* On-Time Percentage */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs text-gray-500 font-medium">On-Time Delivery</span>
                  <span className="text-sm font-bold text-success">96.2%</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2">
                  <div className="bg-success h-2 rounded-full" style={{ width: '96.2%' }} />
                </div>
              </div>

              {/* Avg Delivery Time */}
              <div className="flex items-center justify-between py-3 border-t border-gray-100">
                <div className="flex items-center gap-2">
                  <Timer className="w-4 h-4 text-info" />
                  <span className="text-sm text-gray-600">Avg. Delivery Time</span>
                </div>
                <span className="text-sm font-bold text-gray-900">2.3 days</span>
              </div>

              {/* Failed Deliveries */}
              <div className="flex items-center justify-between py-3 border-t border-gray-100">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-danger" />
                  <span className="text-sm text-gray-600">Failed Deliveries</span>
                </div>
                <span className="text-sm font-bold text-danger">7</span>
              </div>

              {/* Return Rate */}
              <div className="flex items-center justify-between py-3 border-t border-gray-100">
                <div className="flex items-center gap-2">
                  <TrendingDown className="w-4 h-4 text-warning" />
                  <span className="text-sm text-gray-600">Return Rate</span>
                </div>
                <span className="text-sm font-bold text-gray-900">1.4%</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Revenue Chart */}
      <motion.div
        {...fadeUp}
        transition={{ duration: 0.4, delay: 0.4 }}
        className="bg-white rounded-xl border border-gray-100 p-5"
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-sm font-semibold text-gray-900">Revenue - Last 7 Days</h3>
            <p className="text-xs text-gray-500 mt-0.5">
              Total: {formatNaira(REVENUE_DATA.reduce((s, d) => s + d.amount, 0))}
            </p>
          </div>
          <div className="flex items-center gap-1 text-xs font-semibold text-success bg-green-50 px-2.5 py-1 rounded-lg">
            <TrendingUp className="w-3.5 h-3.5" />
            +12.5%
          </div>
        </div>
        <div className="flex items-end justify-between gap-3 h-44">
          {REVENUE_DATA.map((item, idx) => {
            const heightPct = (item.amount / maxRevenue) * 100;
            return (
              <div key={item.day} className="flex-1 flex flex-col items-center gap-2">
                <span className="text-xs font-semibold text-gray-700">{formatNaira(item.amount)}</span>
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${heightPct}%` }}
                  transition={{ duration: 0.6, delay: 0.05 * idx, ease: 'easeOut' }}
                  className="w-full max-w-[48px] bg-primary/15 rounded-t-lg relative group cursor-pointer hover:bg-primary/25 transition-colors"
                >
                  <div className="absolute inset-x-0 bottom-0 bg-primary rounded-t-lg" style={{ height: '60%' }} />
                </motion.div>
                <span className="text-xs text-gray-500 font-medium">{item.day}</span>
              </div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
