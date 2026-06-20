import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Settings2,
  Building2,
  Bell,
  Palette,
  Key,
  CreditCard,
  Save,
  Upload,
  Copy,
  Eye,
  EyeOff,
  RefreshCw,
  CheckCircle,
  ExternalLink,
  Zap,
  ArrowUpCircle,
  Download,
} from 'lucide-react';

const TABS = [
  { id: 'company', label: 'Company Profile', icon: Building2 },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'branding', label: 'Branding', icon: Palette },
  { id: 'api', label: 'API Keys', icon: Key },
  { id: 'billing', label: 'Billing', icon: CreditCard },
];

const NOTIFICATION_EVENTS = [
  'Shipment created',
  'Picked up',
  'In transit',
  'Delivered',
  'Failed delivery',
];

const PLAN_FEATURES = [
  'Up to 5,000 shipments/month',
  'Custom branded tracking page',
  'SMS + Email notifications',
  'Priority support',
  '10 user accounts',
  'Advanced analytics',
  'API access',
  'Barcode scanning',
];

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: 'easeOut' },
  },
  exit: {
    opacity: 0,
    y: -10,
    transition: { duration: 0.2 },
  },
};

function Toggle({ enabled, onToggle }) {
  return (
    <button
      onClick={onToggle}
      className={`relative w-11 h-6 rounded-full transition-colors ${
        enabled ? 'bg-primary' : 'bg-gray-300'
      }`}
    >
      <span
        className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${
          enabled ? 'translate-x-5' : 'translate-x-0'
        }`}
      />
    </button>
  );
}

function CompanyProfile() {
  const [form, setForm] = useState({
    name: 'GIG Logistics',
    email: 'operations@giglogistics.com',
    phone: '+234 800 000 0000',
    address: '12 Akin Adesola Street, Victoria Island, Lagos',
    regNumber: 'RC-1234567',
  });

  const update = (key, val) => setForm((prev) => ({ ...prev, [key]: val }));

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-gray-700">Company Name</label>
          <input
            type="text"
            value={form.name}
            onChange={(e) => update('name', e.target.value)}
            className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
          />
        </div>
        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-gray-700">Company Email</label>
          <input
            type="email"
            value={form.email}
            onChange={(e) => update('email', e.target.value)}
            className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
          />
        </div>
        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-gray-700">Phone Number</label>
          <input
            type="tel"
            value={form.phone}
            onChange={(e) => update('phone', e.target.value)}
            className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
          />
        </div>
        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-gray-700">Business Registration Number</label>
          <input
            type="text"
            value={form.regNumber}
            onChange={(e) => update('regNumber', e.target.value)}
            className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
          />
        </div>
      </div>
      <div className="space-y-1.5">
        <label className="block text-sm font-medium text-gray-700">Address</label>
        <input
          type="text"
          value={form.address}
          onChange={(e) => update('address', e.target.value)}
          className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
        />
      </div>
      <div className="pt-2">
        <button className="inline-flex items-center gap-2 px-6 py-2.5 bg-primary text-white font-medium rounded-lg hover:bg-primary-dark transition-colors shadow-sm">
          <Save size={18} />
          Save Changes
        </button>
      </div>
    </div>
  );
}

function Notifications() {
  const [channels, setChannels] = useState({
    email: true,
    sms: true,
    whatsapp: false,
  });
  const [events, setEvents] = useState({
    'Shipment created': true,
    'Picked up': true,
    'In transit': false,
    'Delivered': true,
    'Failed delivery': true,
  });

  const toggleChannel = (ch) =>
    setChannels((prev) => ({ ...prev, [ch]: !prev[ch] }));
  const toggleEvent = (ev) =>
    setEvents((prev) => ({ ...prev, [ev]: !prev[ev] }));

  return (
    <div className="space-y-8">
      {/* Channels */}
      <div>
        <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">
          Notification Channels
        </h3>
        <div className="space-y-4">
          {[
            { key: 'email', label: 'Email Notifications', desc: 'Receive updates via email' },
            { key: 'sms', label: 'SMS Notifications', desc: 'Receive updates via SMS' },
            { key: 'whatsapp', label: 'WhatsApp Notifications', desc: 'Receive updates via WhatsApp' },
          ].map((ch) => (
            <div
              key={ch.key}
              className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
            >
              <div>
                <p className="text-sm font-medium text-gray-800">{ch.label}</p>
                <p className="text-xs text-gray-500 mt-0.5">{ch.desc}</p>
              </div>
              <Toggle enabled={channels[ch.key]} onToggle={() => toggleChannel(ch.key)} />
            </div>
          ))}
        </div>
      </div>

      {/* Events */}
      <div>
        <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">
          Notification Events
        </h3>
        <div className="space-y-3">
          {NOTIFICATION_EVENTS.map((ev) => (
            <label
              key={ev}
              className="flex items-center gap-3 cursor-pointer p-3 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <input
                type="checkbox"
                checked={events[ev]}
                onChange={() => toggleEvent(ev)}
                className="w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary/30"
              />
              <span className="text-sm text-gray-700">{ev}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="pt-2">
        <button className="inline-flex items-center gap-2 px-6 py-2.5 bg-primary text-white font-medium rounded-lg hover:bg-primary-dark transition-colors shadow-sm">
          <Save size={18} />
          Save Preferences
        </button>
      </div>
    </div>
  );
}

function Branding() {
  const [primaryColor, setPrimaryColor] = useState('#E74C3C');

  return (
    <div className="space-y-8">
      {/* Logo Upload */}
      <div>
        <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">
          Company Logo
        </h3>
        <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-primary/40 transition-colors">
          <Upload size={36} className="mx-auto text-gray-400 mb-3" />
          <p className="text-sm font-medium text-gray-700">
            Drag and drop your logo, or{' '}
            <span className="text-primary cursor-pointer hover:underline">browse files</span>
          </p>
          <p className="text-xs text-gray-400 mt-1">PNG, JPG, SVG up to 2MB. Recommended: 200x60px</p>
        </div>
      </div>

      {/* Primary Color */}
      <div>
        <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">
          Brand Color
        </h3>
        <div className="flex items-center gap-4">
          <div
            className="w-12 h-12 rounded-lg border-2 border-gray-200 shadow-inner"
            style={{ backgroundColor: primaryColor }}
          />
          <div className="space-y-1.5">
            <label className="block text-sm text-gray-600">Hex Color Code</label>
            <input
              type="text"
              value={primaryColor}
              onChange={(e) => setPrimaryColor(e.target.value)}
              className="w-40 px-4 py-2 bg-white border border-gray-200 rounded-lg text-gray-900 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
            />
          </div>
        </div>
      </div>

      {/* Tracking Page URL */}
      <div>
        <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">
          Custom Tracking Page
        </h3>
        <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
          <ExternalLink size={18} className="text-primary flex-shrink-0" />
          <div>
            <p className="text-sm font-medium text-gray-800">Your tracking page URL</p>
            <p className="text-sm text-primary font-mono mt-0.5">track.shiptrack.ng/gig-logistics</p>
          </div>
        </div>
      </div>

      <div className="pt-2">
        <button className="inline-flex items-center gap-2 px-6 py-2.5 bg-primary text-white font-medium rounded-lg hover:bg-primary-dark transition-colors shadow-sm">
          <Save size={18} />
          Save Branding
        </button>
      </div>
    </div>
  );
}

function ApiKeys() {
  const [showKey, setShowKey] = useState(false);
  const [copied, setCopied] = useState(false);
  const apiKey = 'stn_demo_4f8b2c1d9e7a6f3b5c8d2e1a4f7b9c3d';
  const [webhookUrl, setWebhookUrl] = useState('https://api.giglogistics.com/webhooks/shiptrack');

  const handleCopy = () => {
    navigator.clipboard.writeText(apiKey).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-8">
      {/* API Key */}
      <div>
        <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">
          Live API Key
        </h3>
        <div className="flex items-center gap-3">
          <div className="flex-1 flex items-center gap-2 px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg font-mono text-sm text-gray-700">
            {showKey ? apiKey : 'stn_demo_xxxxxxxxxxxxxxxxxxxxxxxxxxxx'}
          </div>
          <button
            onClick={() => setShowKey(!showKey)}
            className="p-2.5 rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 transition-colors"
            title={showKey ? 'Hide key' : 'Show key'}
          >
            {showKey ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
          <button
            onClick={handleCopy}
            className="p-2.5 rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 transition-colors"
            title="Copy key"
          >
            {copied ? <CheckCircle size={18} className="text-success" /> : <Copy size={18} />}
          </button>
        </div>
        <button className="mt-3 inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-primary border border-primary/30 rounded-lg hover:bg-primary/5 transition-colors">
          <RefreshCw size={15} />
          Generate New Key
        </button>
      </div>

      {/* Usage Stats */}
      <div>
        <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">
          API Usage
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 bg-gray-50 rounded-lg">
            <p className="text-xs text-gray-500 uppercase tracking-wider">Requests Today</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">1,247</p>
          </div>
          <div className="p-4 bg-gray-50 rounded-lg">
            <p className="text-xs text-gray-500 uppercase tracking-wider">Monthly Limit</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">50,000</p>
          </div>
        </div>
      </div>

      {/* Webhook URL */}
      <div>
        <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">
          Webhook URL
        </h3>
        <input
          type="url"
          value={webhookUrl}
          onChange={(e) => setWebhookUrl(e.target.value)}
          className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-lg text-gray-900 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
        />
        <p className="text-xs text-gray-400 mt-1.5">
          We will send POST requests to this URL for real-time shipment status updates.
        </p>
      </div>

      <div className="pt-2">
        <button className="inline-flex items-center gap-2 px-6 py-2.5 bg-primary text-white font-medium rounded-lg hover:bg-primary-dark transition-colors shadow-sm">
          <Save size={18} />
          Save API Settings
        </button>
      </div>
    </div>
  );
}

function Billing() {
  const used = 3450;
  const limit = 5000;
  const pct = (used / limit) * 100;

  return (
    <div className="space-y-8">
      {/* Current Plan */}
      <div className="p-6 bg-gradient-to-r from-primary to-primary-dark rounded-xl text-white">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm font-medium text-blue-200">Current Plan</p>
            <h3 className="text-2xl font-bold mt-1">Business</h3>
            <p className="text-sm text-blue-200 mt-2">Billed monthly</p>
          </div>
          <div className="text-right">
            <p className="text-3xl font-bold">
              {'₦'}75,000<span className="text-sm font-normal text-blue-200">/mo</span>
            </p>
          </div>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-2">
          {PLAN_FEATURES.map((feature) => (
            <div key={feature} className="flex items-center gap-2 text-sm text-blue-100">
              <CheckCircle size={14} className="flex-shrink-0" />
              {feature}
            </div>
          ))}
        </div>
      </div>

      {/* Usage */}
      <div>
        <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">
          Monthly Usage
        </h3>
        <div className="p-5 bg-white border border-gray-200 rounded-xl">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-gray-600">Shipments this month</span>
            <span className="text-sm font-semibold text-gray-900">
              {used.toLocaleString()} / {limit.toLocaleString()}
            </span>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-3">
            <motion.div
              className={`h-3 rounded-full ${pct > 80 ? 'bg-secondary' : 'bg-primary'}`}
              initial={{ width: 0 }}
              animate={{ width: `${pct}%` }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            />
          </div>
          <p className="text-xs text-gray-400 mt-2">
            {pct > 80
              ? 'Approaching limit. Consider upgrading your plan.'
              : `${(limit - used).toLocaleString()} shipments remaining`}
          </p>
        </div>
      </div>

      {/* Billing Info */}
      <div>
        <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">
          Billing Details
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 bg-gray-50 rounded-lg">
            <p className="text-xs text-gray-500 uppercase tracking-wider">Next Billing Date</p>
            <p className="text-lg font-bold text-gray-900 mt-1">July 1, 2026</p>
          </div>
          <div className="p-4 bg-gray-50 rounded-lg">
            <p className="text-xs text-gray-500 uppercase tracking-wider">Payment Method</p>
            <p className="text-lg font-bold text-gray-900 mt-1">Visa ****4521</p>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3 flex-wrap">
        <button className="inline-flex items-center gap-2 px-5 py-2.5 bg-secondary text-white font-medium rounded-lg hover:bg-secondary-dark transition-colors shadow-sm">
          <ArrowUpCircle size={18} />
          Upgrade Plan
        </button>
        <button className="inline-flex items-center gap-2 px-5 py-2.5 text-gray-700 border border-gray-200 font-medium rounded-lg hover:bg-gray-50 transition-colors">
          <Download size={18} />
          Download Invoice
        </button>
      </div>
    </div>
  );
}

export default function Settings() {
  const [activeTab, setActiveTab] = useState('company');

  const renderContent = () => {
    switch (activeTab) {
      case 'company':
        return <CompanyProfile />;
      case 'notifications':
        return <Notifications />;
      case 'branding':
        return <Branding />;
      case 'api':
        return <ApiKeys />;
      case 'billing':
        return <Billing />;
      default:
        return <CompanyProfile />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
        <p className="text-gray-500 mt-1">Manage your account, notifications, and integrations</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Tabs Sidebar */}
        <div className="lg:w-56 flex-shrink-0">
          <nav className="flex lg:flex-col gap-1 overflow-x-auto lg:overflow-visible bg-white rounded-xl border border-gray-200 p-2">
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2.5 px-4 py-2.5 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                    isActive
                      ? 'bg-primary text-white shadow-sm'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <tab.icon size={17} />
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Content */}
        <div className="flex-1 bg-white rounded-xl border border-gray-200 p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
