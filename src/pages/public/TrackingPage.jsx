import { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Copy,
  Check,
  Package,
  MapPin,
  ArrowRight,
  Calendar,
  Weight,
  Truck,
  User,
  Phone,
  Home,
  Clock,
  AlertCircle,
  CheckCircle2,
  CircleDot,
  Loader2,
} from 'lucide-react';
import {
  generateSampleShipments,
  SHIPMENT_STATUSES,
  formatDate,
  formatDateTime,
} from '@/data/trackingData';

/* ──────────────────────────────────────────────
   Constants
   ────────────────────────────────────────────── */
const STATUS_ORDER = [
  'PENDING',
  'PICKED_UP',
  'IN_TRANSIT',
  'AT_HUB',
  'OUT_FOR_DELIVERY',
  'DELIVERED',
];

const STATUS_LABELS = {
  PENDING: 'Pending',
  PICKED_UP: 'Picked Up',
  IN_TRANSIT: 'In Transit',
  AT_HUB: 'At Hub',
  OUT_FOR_DELIVERY: 'Out for Delivery',
  DELIVERED: 'Delivered',
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.45, ease: 'easeOut' },
  }),
};

const stagger = {
  visible: { transition: { staggerChildren: 0.08 } },
};

/* ──────────────────────────────────────────────
   Search Bar
   ────────────────────────────────────────────── */
function SearchBar({ initialValue = '', onSearch }) {
  const [input, setInput] = useState(initialValue);

  useEffect(() => {
    setInput(initialValue);
  }, [initialValue]);

  function handleSubmit(e) {
    e.preventDefault();
    const val = input.trim();
    if (val) onSearch(val);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-2xl mx-auto flex flex-col sm:flex-row items-stretch sm:items-center bg-white rounded-xl sm:rounded-full shadow-lg border border-gray-100 overflow-hidden"
    >
      <div className="flex-1 flex items-center px-5 py-3.5">
        <Search className="w-5 h-5 text-gray-400 mr-3 shrink-0" />
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter tracking number"
          className="w-full text-gray-800 text-base placeholder-gray-400 outline-none bg-transparent"
        />
      </div>
      <button
        type="submit"
        className="gradient-orange text-white font-semibold px-8 py-3.5 sm:rounded-full hover:opacity-90 transition-opacity cursor-pointer"
      >
        Track
      </button>
    </form>
  );
}

/* ──────────────────────────────────────────────
   Copy Button
   ────────────────────────────────────────────── */
function CopyButton({ text }) {
  const [copied, setCopied] = useState(false);

  function handleCopy() {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  return (
    <button
      onClick={handleCopy}
      className="inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-primary transition-colors cursor-pointer"
      title="Copy tracking number"
    >
      {copied ? (
        <>
          <Check className="w-4 h-4 text-success" />
          <span className="text-success">Copied</span>
        </>
      ) : (
        <>
          <Copy className="w-4 h-4" />
          <span>Copy</span>
        </>
      )}
    </button>
  );
}

/* ──────────────────────────────────────────────
   Progress Bar
   ────────────────────────────────────────────── */
function ProgressBar({ currentStatus }) {
  const currentIndex = STATUS_ORDER.indexOf(currentStatus);
  const isReturned = currentStatus === 'RETURNED';
  const isOnHold = currentStatus === 'ON_HOLD';

  if (isReturned || isOnHold) {
    return (
      <div className="bg-white rounded-2xl border border-gray-100 p-6 md:p-8">
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-6">
          Shipment Progress
        </h3>
        <div className="flex items-center justify-center py-4">
          <div
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-sm ${
              isReturned
                ? 'bg-red-100 text-red-700'
                : 'bg-amber-100 text-amber-700'
            }`}
          >
            <AlertCircle className="w-4 h-4" />
            {isReturned ? 'Shipment Returned' : 'Shipment On Hold'}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-6 md:p-8">
      <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-8">
        Shipment Progress
      </h3>

      {/* Desktop progress */}
      <div className="hidden md:block">
        <div className="relative flex items-center justify-between">
          {/* Background line */}
          <div className="absolute top-4 left-4 right-4 h-0.5 bg-gray-200" />
          {/* Filled line */}
          <div
            className="absolute top-4 left-4 h-0.5 bg-primary transition-all duration-700"
            style={{
              width:
                currentIndex >= 0
                  ? `${(currentIndex / (STATUS_ORDER.length - 1)) * (100 - (8 / 6))}%`
                  : '0%',
            }}
          />

          {STATUS_ORDER.map((status, i) => {
            const isCompleted = i < currentIndex;
            const isCurrent = i === currentIndex;
            const isPending = i > currentIndex;

            return (
              <div key={status} className="relative flex flex-col items-center z-10">
                {/* Dot */}
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all duration-500 ${
                    isCompleted
                      ? 'bg-primary border-primary'
                      : isCurrent
                        ? 'bg-white border-primary shadow-lg shadow-primary/20'
                        : 'bg-white border-gray-300'
                  }`}
                >
                  {isCompleted ? (
                    <CheckCircle2 className="w-5 h-5 text-white" />
                  ) : isCurrent ? (
                    <motion.div
                      animate={{ scale: [1, 1.3, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                      className="w-3 h-3 rounded-full bg-primary"
                    />
                  ) : (
                    <div className="w-2.5 h-2.5 rounded-full bg-gray-300" />
                  )}
                </div>
                {/* Label */}
                <span
                  className={`mt-3 text-xs font-medium text-center whitespace-nowrap ${
                    isCompleted || isCurrent
                      ? 'text-primary font-semibold'
                      : 'text-gray-400'
                  }`}
                >
                  {STATUS_LABELS[status]}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Mobile progress - vertical */}
      <div className="md:hidden space-y-0">
        {STATUS_ORDER.map((status, i) => {
          const isCompleted = i < currentIndex;
          const isCurrent = i === currentIndex;

          return (
            <div key={status} className="flex items-start gap-3">
              <div className="flex flex-col items-center">
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center border-2 shrink-0 ${
                    isCompleted
                      ? 'bg-primary border-primary'
                      : isCurrent
                        ? 'bg-white border-primary'
                        : 'bg-white border-gray-300'
                  }`}
                >
                  {isCompleted && (
                    <CheckCircle2 className="w-4 h-4 text-white" />
                  )}
                  {isCurrent && (
                    <motion.div
                      animate={{ scale: [1, 1.3, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                      className="w-2 h-2 rounded-full bg-primary"
                    />
                  )}
                </div>
                {i < STATUS_ORDER.length - 1 && (
                  <div
                    className={`w-0.5 h-6 ${
                      isCompleted ? 'bg-primary' : 'bg-gray-200'
                    }`}
                  />
                )}
              </div>
              <span
                className={`text-sm pt-0.5 ${
                  isCompleted || isCurrent
                    ? 'text-primary font-semibold'
                    : 'text-gray-400'
                }`}
              >
                {STATUS_LABELS[status]}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────
   Tracking Timeline
   ────────────────────────────────────────────── */
function TrackingTimeline({ history }) {
  const reversed = [...history].reverse();

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-6 md:p-8">
      <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-6">
        Tracking History
      </h3>

      <div className="space-y-0">
        {reversed.map((event, i) => {
          const statusInfo = SHIPMENT_STATUSES[event.status];
          const isFirst = i === 0;

          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="tracking-line relative pl-12 pb-8"
            >
              {/* Status dot */}
              <div
                className={`absolute left-1.5 top-1 w-5 h-5 rounded-full border-2 border-white shadow-sm ${statusInfo?.dot || 'bg-gray-400'} ${
                  isFirst ? 'ring-4 ring-blue-100' : ''
                }`}
              />

              <div>
                {/* Status label */}
                <span
                  className={`status-badge ${statusInfo?.color || 'bg-gray-100 text-gray-700'}`}
                >
                  {statusInfo?.label || event.status}
                </span>

                {/* Location */}
                <div className="mt-2 flex items-center gap-1.5 text-sm text-gray-700 font-medium">
                  <MapPin className="w-3.5 h-3.5 text-gray-400" />
                  {event.location}
                </div>

                {/* Description */}
                <p className="mt-1 text-sm text-gray-500">
                  {event.description}
                </p>

                {/* Meta */}
                <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-gray-400">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {formatDateTime(event.timestamp)}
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
    </div>
  );
}

/* ──────────────────────────────────────────────
   Sender / Receiver Cards
   ────────────────────────────────────────────── */
function ContactCard({ title, icon: Icon, data }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-6">
      <h3 className="flex items-center gap-2 text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">
        <Icon className="w-4 h-4" />
        {title}
      </h3>
      <div className="space-y-3">
        <div className="flex items-start gap-3">
          <User className="w-4 h-4 text-gray-400 mt-0.5 shrink-0" />
          <span className="text-gray-800 font-medium">{data.name}</span>
        </div>
        <div className="flex items-start gap-3">
          <Phone className="w-4 h-4 text-gray-400 mt-0.5 shrink-0" />
          <span className="text-gray-600 text-sm">{data.phone}</span>
        </div>
        <div className="flex items-start gap-3">
          <Home className="w-4 h-4 text-gray-400 mt-0.5 shrink-0" />
          <span className="text-gray-600 text-sm">{data.address}</span>
        </div>
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────
   Not Found View
   ────────────────────────────────────────────── */
function NotFound({ trackingNumber }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="max-w-lg mx-auto text-center py-16"
    >
      <div className="w-20 h-20 rounded-full bg-red-50 flex items-center justify-center mx-auto mb-6">
        <AlertCircle className="w-10 h-10 text-danger" />
      </div>
      <h2 className="text-2xl font-bold text-dark">Shipment Not Found</h2>
      <p className="mt-3 text-gray-500 leading-relaxed">
        We couldn&apos;t find a shipment with tracking number{' '}
        <span className="font-mono font-semibold text-gray-700">
          {trackingNumber}
        </span>
        . Please check the number and try again.
      </p>
      <div className="mt-6 bg-gray-50 rounded-xl p-4 text-sm text-gray-500 text-left">
        <p className="font-medium text-gray-600 mb-2">Helpful tips:</p>
        <ul className="space-y-1.5 list-disc list-inside">
          <li>Tracking numbers usually start with a 3-letter company code</li>
          <li>Check for typos or extra spaces</li>
          <li>New shipments may take a few minutes to appear</li>
          <li>Contact your logistics provider if the issue persists</li>
        </ul>
      </div>
    </motion.div>
  );
}

/* ──────────────────────────────────────────────
   Empty State (no search yet)
   ────────────────────────────────────────────── */
function EmptyState() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-lg mx-auto text-center py-16"
    >
      <div className="w-20 h-20 rounded-full bg-blue-50 flex items-center justify-center mx-auto mb-6">
        <Package className="w-10 h-10 text-primary" />
      </div>
      <h2 className="text-2xl font-bold text-dark">Track Your Shipment</h2>
      <p className="mt-3 text-gray-500 leading-relaxed">
        Enter your tracking number above to see real-time updates on your
        shipment&apos;s location and delivery status.
      </p>
      <p className="mt-4 text-sm text-gray-400">
        Example:{' '}
        <span className="font-mono text-gray-600">GIG26060006498</span>
      </p>
    </motion.div>
  );
}

/* ──────────────────────────────────────────────
   Tracking Result
   ────────────────────────────────────────────── */
function TrackingResult({ shipment }) {
  const s = shipment;
  const statusInfo = SHIPMENT_STATUSES[s.status];

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={stagger}
      className="space-y-6"
    >
      {/* Top card: tracking number, status, company */}
      <motion.div
        variants={fadeUp}
        className="bg-white rounded-2xl border border-gray-100 p-6 md:p-8"
      >
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">
              Tracking Number
            </p>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl md:text-3xl font-bold text-dark font-mono tracking-wider">
                {s.trackingNumber}
              </h1>
              <CopyButton text={s.trackingNumber} />
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Company */}
            <div className="flex items-center gap-2 text-gray-600">
              <span className="text-2xl">{s.company.logo}</span>
              <span className="font-semibold">{s.company.name}</span>
            </div>

            {/* Status badge */}
            <span className={`status-badge text-sm ${statusInfo?.color || ''}`}>
              <span
                className={`w-2 h-2 rounded-full ${statusInfo?.dot || 'bg-gray-400'}`}
              />
              {statusInfo?.label || s.status}
            </span>
          </div>
        </div>
      </motion.div>

      {/* Shipment info row */}
      <motion.div
        variants={fadeUp}
        custom={1}
        className="bg-white rounded-2xl border border-gray-100 p-6 md:p-8"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {/* Origin -> Destination */}
          <div className="flex items-center gap-4">
            <div className="flex-1">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">
                Origin
              </p>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-primary shrink-0" />
                <span className="font-semibold text-dark">{s.origin}</span>
              </div>
            </div>

            <div className="flex flex-col items-center px-2">
              <div className="w-16 md:w-24 h-px bg-gray-300 relative">
                <ArrowRight className="w-4 h-4 text-primary absolute -right-2 -top-2" />
              </div>
            </div>

            <div className="flex-1">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">
                Destination
              </p>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-secondary shrink-0" />
                <span className="font-semibold text-dark">{s.destination}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Details grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-gray-100">
          <div>
            <p className="text-xs text-gray-400 font-medium mb-0.5">Package</p>
            <div className="flex items-center gap-1.5">
              <Package className="w-3.5 h-3.5 text-gray-400" />
              <span className="text-sm font-medium text-gray-700">
                {s.packageType.label}
              </span>
            </div>
          </div>
          <div>
            <p className="text-xs text-gray-400 font-medium mb-0.5">Weight</p>
            <div className="flex items-center gap-1.5">
              <Weight className="w-3.5 h-3.5 text-gray-400" />
              <span className="text-sm font-medium text-gray-700">
                {s.weight} kg
              </span>
            </div>
          </div>
          <div>
            <p className="text-xs text-gray-400 font-medium mb-0.5">Service</p>
            <div className="flex items-center gap-1.5">
              <Truck className="w-3.5 h-3.5 text-gray-400" />
              <span className="text-sm font-medium text-gray-700">
                {s.serviceType.label}
              </span>
            </div>
          </div>
          <div>
            <p className="text-xs text-gray-400 font-medium mb-0.5">
              Est. Delivery
            </p>
            <div className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-gray-400" />
              <span className="text-sm font-medium text-gray-700">
                {formatDate(s.estimatedDelivery)}
              </span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Progress bar */}
      <motion.div variants={fadeUp} custom={2}>
        <ProgressBar currentStatus={s.status} />
      </motion.div>

      {/* Timeline + Contacts grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Timeline */}
        <motion.div variants={fadeUp} custom={3} className="lg:col-span-2">
          <TrackingTimeline history={s.history} />
        </motion.div>

        {/* Sender / Receiver */}
        <motion.div variants={fadeUp} custom={4} className="space-y-6">
          <ContactCard
            title="Sender"
            icon={User}
            data={s.sender}
          />
          <ContactCard
            title="Receiver"
            icon={User}
            data={s.receiver}
          />
        </motion.div>
      </div>
    </motion.div>
  );
}

/* ──────────────────────────────────────────────
   PAGE
   ────────────────────────────────────────────── */
export default function TrackingPage() {
  const { trackingNumber: paramNumber } = useParams();
  const navigate = useNavigate();

  const [searchedNumber, setSearchedNumber] = useState(paramNumber || '');
  const [searching, setSearching] = useState(false);

  const shipments = useMemo(() => generateSampleShipments(), []);

  const result = useMemo(() => {
    if (!searchedNumber) return null;
    return (
      shipments.find(
        (s) =>
          s.trackingNumber.toLowerCase() === searchedNumber.toLowerCase()
      ) || 'NOT_FOUND'
    );
  }, [searchedNumber, shipments]);

  // Auto-search when param changes
  useEffect(() => {
    if (paramNumber) {
      setSearching(true);
      // Small delay for UX polish (shows loading briefly)
      const timer = setTimeout(() => {
        setSearchedNumber(paramNumber);
        setSearching(false);
      }, 600);
      return () => clearTimeout(timer);
    }
  }, [paramNumber]);

  function handleSearch(num) {
    setSearching(true);
    navigate(`/track/${num}`, { replace: true });
    setTimeout(() => {
      setSearchedNumber(num);
      setSearching(false);
    }, 600);
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="gradient-hero py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <h1 className="text-2xl md:text-3xl font-bold text-white">
              Track Your Shipment
            </h1>
            <p className="mt-2 text-blue-200">
              Enter your tracking number to see real-time delivery updates
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <SearchBar
              initialValue={paramNumber || ''}
              onSearch={handleSearch}
            />
          </motion.div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <AnimatePresence mode="wait">
          {searching ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-20"
            >
              <Loader2 className="w-10 h-10 text-primary animate-spin" />
              <p className="mt-4 text-gray-500 font-medium">
                Looking up shipment...
              </p>
            </motion.div>
          ) : !searchedNumber ? (
            <EmptyState key="empty" />
          ) : result === 'NOT_FOUND' ? (
            <NotFound key="notfound" trackingNumber={searchedNumber} />
          ) : (
            <TrackingResult key="result" shipment={result} />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
