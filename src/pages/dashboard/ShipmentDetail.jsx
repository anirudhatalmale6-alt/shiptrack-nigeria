import { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Package,
  Printer,
  RefreshCw,
  MapPin,
  Phone,
  User,
  Scale,
  Clock,
  Truck,
  DollarSign,
  Globe,
  ChevronDown,
  MessageSquare,
  AlertTriangle,
} from 'lucide-react';
import {
  generateSampleShipments,
  SHIPMENT_STATUSES,
  NIGERIAN_CITIES,
  formatNaira,
  formatDate,
  formatDateTime,
} from '@/data/trackingData';

const STATUS_OPTIONS = Object.entries(SHIPMENT_STATUSES).map(([key, val]) => ({
  key,
  ...val,
}));

export default function ShipmentDetail() {
  const { id } = useParams();
  const allShipments = useMemo(() => generateSampleShipments(25), []);
  const baseShipment = allShipments.find((s) => s.id === id);

  const [extraEvents, setExtraEvents] = useState([]);
  const [currentStatus, setCurrentStatus] = useState(baseShipment?.status || 'PENDING');
  const [updateForm, setUpdateForm] = useState({
    status: '',
    location: '',
    notes: '',
  });

  if (!baseShipment) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="flex flex-col items-center justify-center py-24 px-4"
      >
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
          <AlertTriangle className="w-8 h-8 text-gray-400" />
        </div>
        <h2 className="text-xl font-bold text-gray-900 mb-1">Shipment not found</h2>
        <p className="text-sm text-gray-500 mb-5">
          The shipment you are looking for does not exist or has been removed.
        </p>
        <Link
          to="/dashboard/shipments"
          className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-semibold px-5 py-2.5 rounded-xl text-sm transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Shipments
        </Link>
      </motion.div>
    );
  }

  const shipment = baseShipment;
  const allHistory = [...shipment.history, ...extraEvents].sort(
    (a, b) => new Date(b.timestamp) - new Date(a.timestamp)
  );
  const statusInfo = SHIPMENT_STATUSES[currentStatus] || SHIPMENT_STATUSES.PENDING;

  function handleStatusUpdate() {
    if (!updateForm.status) return;

    const newEvent = {
      status: updateForm.status,
      location: updateForm.location || shipment.destination,
      timestamp: new Date().toISOString(),
      description:
        updateForm.notes ||
        `Status updated to ${SHIPMENT_STATUSES[updateForm.status]?.label || updateForm.status}.`,
      updatedBy: 'Admin - Adebayo Ogunlesi',
    };

    setExtraEvents((prev) => [...prev, newEvent]);
    setCurrentStatus(updateForm.status);
    setUpdateForm({ status: '', location: '', notes: '' });
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div className="flex items-center gap-4">
          <Link
            to="/dashboard/shipments"
            className="p-2 rounded-lg border border-gray-200 text-gray-600 hover:bg-white hover:border-gray-300 transition-all"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 font-mono">
              {shipment.trackingNumber}
            </h1>
            <div className="flex items-center gap-2 mt-1">
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${statusInfo.color}`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${statusInfo.dot}`} />
                {statusInfo.label}
              </span>
              {shipment.isInternational && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-purple-100 text-purple-700 rounded-full text-xs font-semibold">
                  <Globe className="w-3 h-3" />
                  International
                </span>
              )}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium border border-gray-200 rounded-xl text-gray-700 hover:bg-gray-50 transition-all">
            <Printer className="w-4 h-4" />
            Print Label
          </button>
          <a
            href="#status-update"
            className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-semibold px-4 py-2.5 rounded-xl shadow-sm hover:shadow-md transition-all text-sm"
          >
            <RefreshCw className="w-4 h-4" />
            Update Status
          </a>
        </div>
      </div>

      {/* Info Cards Row */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6"
      >
        {/* Route */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
            <MapPin className="w-3.5 h-3.5" />
            Route
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-gray-900 truncate">{shipment.origin}</span>
            <ArrowRight className="w-4 h-4 text-secondary flex-shrink-0" />
            <span className="text-sm font-semibold text-gray-900 truncate">
              {shipment.destination}
            </span>
          </div>
        </div>

        {/* Package */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
            <Package className="w-3.5 h-3.5" />
            Package
          </div>
          <p className="text-sm font-semibold text-gray-900">
            {shipment.packageType.icon} {shipment.packageType.label}
          </p>
          <p className="text-xs text-gray-500 mt-0.5">
            <Scale className="w-3 h-3 inline mr-1" />
            {shipment.weight} kg
          </p>
        </div>

        {/* Service */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
            <Truck className="w-3.5 h-3.5" />
            Service
          </div>
          <p className="text-sm font-semibold text-gray-900">{shipment.serviceType.label}</p>
          <p className="text-xs text-gray-500 mt-0.5">
            <Clock className="w-3 h-3 inline mr-1" />
            {shipment.serviceType.days}
          </p>
        </div>

        {/* Price */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
            <DollarSign className="w-3.5 h-3.5" />
            Price
          </div>
          <p className="text-xl font-bold text-secondary">{formatNaira(shipment.price)}</p>
          <p className="text-xs text-gray-500 mt-0.5">
            ETA: {formatDate(shipment.estimatedDelivery)}
          </p>
        </div>
      </motion.div>

      {/* Sender & Receiver */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.15 }}
        className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6"
      >
        {/* Sender */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
          <h3 className="text-sm font-semibold text-gray-900 flex items-center gap-2 mb-3">
            <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center">
              <User className="w-4 h-4 text-primary" />
            </div>
            Sender
          </h3>
          <div className="space-y-2 text-sm">
            <p className="text-gray-900 font-medium">{shipment.sender.name}</p>
            <p className="text-gray-600 flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-gray-400" />
              {shipment.sender.phone}
            </p>
            <p className="text-gray-600 flex items-start gap-2">
              <MapPin className="w-3.5 h-3.5 text-gray-400 mt-0.5 flex-shrink-0" />
              {shipment.sender.address}
            </p>
          </div>
        </div>

        {/* Receiver */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
          <h3 className="text-sm font-semibold text-gray-900 flex items-center gap-2 mb-3">
            <div className="w-8 h-8 bg-secondary/10 rounded-lg flex items-center justify-center">
              <MapPin className="w-4 h-4 text-secondary" />
            </div>
            Receiver
          </h3>
          <div className="space-y-2 text-sm">
            <p className="text-gray-900 font-medium">{shipment.receiver.name}</p>
            <p className="text-gray-600 flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-gray-400" />
              {shipment.receiver.phone}
            </p>
            <p className="text-gray-600 flex items-start gap-2">
              <MapPin className="w-3.5 h-3.5 text-gray-400 mt-0.5 flex-shrink-0" />
              {shipment.receiver.address}
            </p>
          </div>
        </div>
      </motion.div>

      {/* Tracking Timeline */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.2 }}
        className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 sm:p-6 mb-6"
      >
        <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2 mb-5">
          <Truck className="w-5 h-5 text-primary" />
          Tracking Timeline
        </h3>

        <div className="relative">
          {allHistory.map((event, idx) => {
            const evtStatus = SHIPMENT_STATUSES[event.status] || SHIPMENT_STATUSES.PENDING;
            const isCurrent = idx === 0;

            return (
              <motion.div
                key={`${event.status}-${event.timestamp}-${idx}`}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.25, delay: idx * 0.05 }}
                className="relative pl-10 pb-6 last:pb-0"
              >
                {/* Connector Line */}
                {idx < allHistory.length - 1 && (
                  <div className="absolute left-[17px] top-8 bottom-0 w-0.5 bg-gray-200" />
                )}

                {/* Dot */}
                <div className="absolute left-0 top-1">
                  <div
                    className={`w-[18px] h-[18px] rounded-full border-[3px] border-white shadow-sm flex items-center justify-center ${evtStatus.dot}`}
                  >
                    {isCurrent && (
                      <span className={`absolute w-[18px] h-[18px] rounded-full ${evtStatus.dot} animate-ping opacity-40`} />
                    )}
                  </div>
                </div>

                {/* Content */}
                <div
                  className={`rounded-lg p-3 ${
                    isCurrent ? 'bg-blue-50 border border-blue-100' : 'bg-gray-50'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-1">
                    <span
                      className={`inline-flex items-center gap-1.5 text-xs font-semibold ${evtStatus.color} px-2 py-0.5 rounded-full w-fit`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${evtStatus.dot}`} />
                      {evtStatus.label}
                    </span>
                    <span className="text-xs text-gray-400">{formatDateTime(event.timestamp)}</span>
                  </div>
                  <p className="text-sm text-gray-700 mt-1">{event.description}</p>
                  <div className="flex items-center gap-4 mt-1.5 text-xs text-gray-500">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {event.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <User className="w-3 h-3" />
                      {event.updatedBy}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Status Update Section */}
      <motion.div
        id="status-update"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.25 }}
        className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 sm:p-6"
      >
        <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2 mb-4">
          <RefreshCw className="w-5 h-5 text-primary" />
          Update Status
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
          {/* New Status */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">New Status</label>
            <div className="relative">
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              <select
                value={updateForm.status}
                onChange={(e) =>
                  setUpdateForm((prev) => ({ ...prev, status: e.target.value }))
                }
                className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg bg-gray-50 focus:bg-white focus:border-primary focus:ring-1 focus:ring-primary/30 outline-none transition-all appearance-none cursor-pointer"
              >
                <option value="">Select status</option>
                {STATUS_OPTIONS.map((opt) => (
                  <option key={opt.key} value={opt.key}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Location */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Location</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={updateForm.location}
                onChange={(e) =>
                  setUpdateForm((prev) => ({ ...prev, location: e.target.value }))
                }
                placeholder="Enter location"
                list="city-suggestions"
                className="w-full pl-10 pr-4 py-2.5 text-sm border border-gray-200 rounded-lg bg-gray-50 focus:bg-white focus:border-primary focus:ring-1 focus:ring-primary/30 outline-none transition-all"
              />
              <datalist id="city-suggestions">
                {NIGERIAN_CITIES.map((city) => (
                  <option key={city} value={city} />
                ))}
              </datalist>
            </div>
          </div>

          {/* Notes */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Notes</label>
            <div className="relative">
              <MessageSquare className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
              <textarea
                value={updateForm.notes}
                onChange={(e) =>
                  setUpdateForm((prev) => ({ ...prev, notes: e.target.value }))
                }
                placeholder="Add notes (optional)"
                rows={1}
                className="w-full pl-10 pr-4 py-2.5 text-sm border border-gray-200 rounded-lg bg-gray-50 focus:bg-white focus:border-primary focus:ring-1 focus:ring-primary/30 outline-none transition-all resize-none"
              />
            </div>
          </div>
        </div>

        <button
          onClick={handleStatusUpdate}
          disabled={!updateForm.status}
          className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-semibold px-5 py-2.5 rounded-xl shadow-sm hover:shadow-md transition-all text-sm disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <RefreshCw className="w-4 h-4" />
          Update Status
        </button>
      </motion.div>
    </motion.div>
  );
}
