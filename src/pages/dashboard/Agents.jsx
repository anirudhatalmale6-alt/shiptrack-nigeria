import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Users,
  UserPlus,
  Search,
  Phone,
  MapPin,
  Star,
  Truck,
  Clock,
  Package,
  ChevronRight,
} from 'lucide-react';

const SAMPLE_AGENTS = [
  { id: 1, firstName: 'Chinedu', lastName: 'Okonkwo', phone: '+234 802 345 6789', zone: 'Lagos Island', active: true, deliveriesToday: 6, inProgress: 2, rating: 4.8 },
  { id: 2, firstName: 'Amina', lastName: 'Bello', phone: '+234 803 456 7890', zone: 'Ikeja', active: true, deliveriesToday: 5, inProgress: 1, rating: 4.6 },
  { id: 3, firstName: 'Emeka', lastName: 'Nwankwo', phone: '+234 805 678 9012', zone: 'Lekki', active: true, deliveriesToday: 4, inProgress: 3, rating: 4.9 },
  { id: 4, firstName: 'Fatimah', lastName: 'Abdullahi', phone: '+234 806 789 0123', zone: 'Victoria Island', active: false, deliveriesToday: 0, inProgress: 0, rating: 4.3 },
  { id: 5, firstName: 'Oluwaseun', lastName: 'Adeyemi', phone: '+234 807 890 1234', zone: 'Surulere', active: true, deliveriesToday: 7, inProgress: 1, rating: 4.7 },
  { id: 6, firstName: 'Ngozi', lastName: 'Eze', phone: '+234 808 901 2345', zone: 'Yaba', active: true, deliveriesToday: 3, inProgress: 2, rating: 4.5 },
  { id: 7, firstName: 'Ibrahim', lastName: 'Musa', phone: '+234 809 012 3456', zone: 'Abuja Central', active: true, deliveriesToday: 5, inProgress: 0, rating: 4.4 },
  { id: 8, firstName: 'Blessing', lastName: 'Okafor', phone: '+234 810 123 4567', zone: 'Ajah', active: false, deliveriesToday: 0, inProgress: 0, rating: 4.1 },
  { id: 9, firstName: 'Tunde', lastName: 'Bakare', phone: '+234 811 234 5678', zone: 'Ikoyi', active: true, deliveriesToday: 4, inProgress: 2, rating: 4.6 },
  { id: 10, firstName: 'Hauwa', lastName: 'Garba', phone: '+234 812 345 6789', zone: 'Wuse', active: true, deliveriesToday: 3, inProgress: 1, rating: 5.0 },
  { id: 11, firstName: 'Obinna', lastName: 'Uche', phone: '+234 813 456 7890', zone: 'Festac', active: true, deliveriesToday: 6, inProgress: 2, rating: 4.2 },
  { id: 12, firstName: 'Aisha', lastName: 'Lawal', phone: '+234 814 567 8901', zone: 'Garki', active: false, deliveriesToday: 0, inProgress: 0, rating: 4.0 },
];

const AVATAR_COLORS = [
  'bg-primary text-white',
  'bg-secondary text-white',
  'bg-emerald-500 text-white',
  'bg-purple-500 text-white',
  'bg-pink-500 text-white',
  'bg-cyan-500 text-white',
  'bg-amber-500 text-white',
  'bg-rose-500 text-white',
  'bg-indigo-500 text-white',
  'bg-teal-500 text-white',
  'bg-orange-600 text-white',
  'bg-blue-600 text-white',
];

const STATS = [
  { label: 'Total Agents', value: '24', icon: Users, color: 'text-primary', bg: 'bg-blue-50' },
  { label: 'Active Today', value: '18', icon: Clock, color: 'text-success', bg: 'bg-emerald-50' },
  { label: 'Deliveries Today', value: '48', icon: Package, color: 'text-secondary', bg: 'bg-orange-50' },
  { label: 'Avg Rating', value: '4.6', icon: Star, color: 'text-amber-500', bg: 'bg-amber-50' },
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

function StarRating({ rating }) {
  const fullStars = Math.floor(rating);
  const hasHalf = rating - fullStars >= 0.3;
  const empty = 5 - fullStars - (hasHalf ? 1 : 0);

  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: fullStars }).map((_, i) => (
        <Star key={`f-${i}`} size={14} className="fill-amber-400 text-amber-400" />
      ))}
      {hasHalf && (
        <div className="relative" style={{ width: 14, height: 14 }}>
          <Star size={14} className="text-gray-300 absolute inset-0" />
          <div className="overflow-hidden absolute inset-0" style={{ width: '50%' }}>
            <Star size={14} className="fill-amber-400 text-amber-400" />
          </div>
        </div>
      )}
      {Array.from({ length: empty }).map((_, i) => (
        <Star key={`e-${i}`} size={14} className="text-gray-300" />
      ))}
      <span className="ml-1 text-sm font-medium text-gray-700">{rating.toFixed(1)}</span>
    </div>
  );
}

export default function Agents() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredAgents = useMemo(() => {
    if (!searchQuery.trim()) return SAMPLE_AGENTS;
    const q = searchQuery.toLowerCase();
    return SAMPLE_AGENTS.filter(
      (a) =>
        `${a.firstName} ${a.lastName}`.toLowerCase().includes(q) ||
        a.zone.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Delivery Agents</h1>
          <p className="text-gray-500 mt-1">Manage your delivery workforce and assignments</p>
        </div>
        <button className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-white font-medium rounded-lg hover:bg-primary-dark transition-colors shadow-sm">
          <UserPlus size={18} />
          Add Agent
        </button>
      </div>

      {/* Stats Row */}
      <motion.div
        className="grid grid-cols-2 lg:grid-cols-4 gap-4"
        variants={stagger}
        initial="hidden"
        animate="visible"
      >
        {STATS.map((stat, i) => (
          <motion.div
            key={stat.label}
            variants={fadeUp}
            custom={i}
            className="bg-white rounded-xl border border-gray-200 p-5 flex items-center gap-4"
          >
            <div className={`w-12 h-12 ${stat.bg} rounded-xl flex items-center justify-center`}>
              <stat.icon size={22} className={stat.color} />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              <p className="text-sm text-gray-500">{stat.label}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Search Bar */}
      <div className="relative max-w-md">
        <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Search agents by name or zone..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
        />
      </div>

      {/* Agents Grid */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5"
        variants={stagger}
        initial="hidden"
        animate="visible"
      >
        {filteredAgents.map((agent, i) => {
          const initials = `${agent.firstName[0]}${agent.lastName[0]}`;
          const colorClass = AVATAR_COLORS[agent.id % AVATAR_COLORS.length];

          return (
            <motion.div
              key={agent.id}
              variants={fadeUp}
              custom={i}
              className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md hover:border-primary/20 transition-all"
            >
              {/* Agent Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 ${colorClass} rounded-full flex items-center justify-center font-bold text-sm`}>
                    {initials}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      {agent.firstName} {agent.lastName}
                    </h3>
                    <div className="flex items-center gap-1.5 text-sm text-gray-500">
                      <Phone size={13} />
                      {agent.phone}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <span
                    className={`w-2.5 h-2.5 rounded-full ${
                      agent.active ? 'bg-success' : 'bg-gray-400'
                    }`}
                  />
                  <span className={`text-xs font-medium ${agent.active ? 'text-success' : 'text-gray-500'}`}>
                    {agent.active ? 'Active' : 'Offline'}
                  </span>
                </div>
              </div>

              {/* Zone */}
              <div className="flex items-center gap-1.5 text-sm text-gray-600 mb-4">
                <MapPin size={14} className="text-primary" />
                <span>{agent.zone}</span>
              </div>

              {/* Today's Stats */}
              <div className="flex items-center gap-4 mb-4 py-3 px-4 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-1.5">
                  <Package size={14} className="text-success" />
                  <span className="text-sm text-gray-700">
                    <span className="font-semibold">{agent.deliveriesToday}</span> completed
                  </span>
                </div>
                <div className="w-px h-4 bg-gray-300" />
                <div className="flex items-center gap-1.5">
                  <Truck size={14} className="text-secondary" />
                  <span className="text-sm text-gray-700">
                    <span className="font-semibold">{agent.inProgress}</span> in progress
                  </span>
                </div>
              </div>

              {/* Rating */}
              <div className="mb-4">
                <StarRating rating={agent.rating} />
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3">
                <button className="flex-1 py-2 px-3 text-sm font-medium text-primary border border-primary/30 rounded-lg hover:bg-primary/5 transition-colors flex items-center justify-center gap-1.5">
                  <Users size={14} />
                  View Profile
                </button>
                <button className="flex-1 py-2 px-3 text-sm font-medium text-white bg-secondary rounded-lg hover:bg-secondary-dark transition-colors flex items-center justify-center gap-1.5">
                  <Truck size={14} />
                  Assign Shipment
                </button>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Empty State */}
      {filteredAgents.length === 0 && (
        <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
          <Users size={48} className="mx-auto text-gray-300 mb-3" />
          <h3 className="text-lg font-semibold text-gray-700">No agents found</h3>
          <p className="text-gray-500 mt-1">Try adjusting your search query</p>
        </div>
      )}
    </div>
  );
}
