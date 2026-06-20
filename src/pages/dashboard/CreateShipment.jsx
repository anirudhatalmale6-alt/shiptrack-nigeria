import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  User,
  MapPin,
  Package,
  ClipboardCheck,
  Phone,
  Mail,
  Home,
  Globe,
  Scale,
  FileText,
  DollarSign,
  Printer,
  PlusCircle,
  QrCode,
  X,
  AlertCircle,
} from 'lucide-react';
import {
  NIGERIAN_CITIES,
  PACKAGE_TYPES,
  SERVICE_TYPES,
  generateTrackingNumber,
  formatNaira,
} from '@/data/trackingData';

const STEPS = [
  { number: 1, label: 'Sender', icon: User },
  { number: 2, label: 'Receiver', icon: MapPin },
  { number: 3, label: 'Package', icon: Package },
  { number: 4, label: 'Review', icon: ClipboardCheck },
];

const INITIAL_FORM = {
  sender: { name: '', phone: '', email: '', address: '', city: '' },
  receiver: { name: '', phone: '', email: '', address: '', city: '', country: '' },
  isInternational: false,
  packageType: '',
  serviceType: '',
  weight: '',
  description: '',
  declaredValue: '',
};

function getStepErrors(step, form) {
  const errors = {};
  if (step === 1) {
    if (!form.sender.name.trim()) errors['sender.name'] = true;
    if (!form.sender.phone.trim()) errors['sender.phone'] = true;
    if (!form.sender.address.trim()) errors['sender.address'] = true;
    if (!form.sender.city) errors['sender.city'] = true;
  }
  if (step === 2) {
    if (!form.receiver.name.trim()) errors['receiver.name'] = true;
    if (!form.receiver.phone.trim()) errors['receiver.phone'] = true;
    if (!form.receiver.address.trim()) errors['receiver.address'] = true;
    if (!form.receiver.city.trim()) errors['receiver.city'] = true;
    if (form.isInternational && !form.receiver.country.trim()) errors['receiver.country'] = true;
  }
  if (step === 3) {
    if (!form.packageType) errors['packageType'] = true;
    if (!form.serviceType) errors['serviceType'] = true;
    if (!form.weight || parseFloat(form.weight) <= 0) errors['weight'] = true;
  }
  return errors;
}

function calculatePrice(form) {
  const weight = parseFloat(form.weight) || 0;
  const service = SERVICE_TYPES.find((s) => s.id === form.serviceType);
  if (!service || weight <= 0) return 0;
  const base = 1500 + weight * 200;
  return Math.round((base * service.multiplier) / 100) * 100;
}

export default function CreateShipment() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState(INITIAL_FORM);
  const [touched, setTouched] = useState({});
  const [showSuccess, setShowSuccess] = useState(false);
  const [generatedTracking, setGeneratedTracking] = useState('');

  function updateSender(field, value) {
    setForm((prev) => ({ ...prev, sender: { ...prev.sender, [field]: value } }));
  }

  function updateReceiver(field, value) {
    setForm((prev) => ({ ...prev, receiver: { ...prev.receiver, [field]: value } }));
  }

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function handleNext() {
    const errors = getStepErrors(step, form);
    if (Object.keys(errors).length > 0) {
      setTouched((prev) => ({ ...prev, ...errors }));
      return;
    }
    setTouched({});
    setStep((s) => Math.min(4, s + 1));
  }

  function handleBack() {
    setTouched({});
    setStep((s) => Math.max(1, s - 1));
  }

  function handleSubmit() {
    const tracking = generateTrackingNumber('STN');
    setGeneratedTracking(tracking);
    setShowSuccess(true);
  }

  function handleCreateAnother() {
    setForm(INITIAL_FORM);
    setStep(1);
    setTouched({});
    setShowSuccess(false);
    setGeneratedTracking('');
  }

  const errors = getStepErrors(step, form);

  function fieldClass(fieldKey) {
    const hasError = touched[fieldKey] && errors[fieldKey];
    return `w-full px-4 py-2.5 text-sm border rounded-lg bg-gray-50 focus:bg-white outline-none transition-all ${
      hasError
        ? 'border-danger focus:border-danger focus:ring-1 focus:ring-danger/30'
        : 'border-gray-200 focus:border-primary focus:ring-1 focus:ring-primary/30'
    }`;
  }

  const price = calculatePrice(form);
  const selectedPackage = PACKAGE_TYPES.find((p) => p.id === form.packageType);
  const selectedService = SERVICE_TYPES.find((s) => s.id === form.serviceType);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <button
          onClick={() => navigate('/dashboard/shipments')}
          className="p-2 rounded-lg border border-gray-200 text-gray-600 hover:bg-white hover:border-gray-300 transition-all"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Create New Shipment</h1>
          <p className="text-sm text-gray-500 mt-0.5">Fill in the details to create a shipment</p>
        </div>
      </div>

      {/* Step Indicator */}
      <div className="bg-white rounded-xl border border-gray-200 p-4 sm:p-6 mb-6 shadow-sm">
        <div className="flex items-center justify-between">
          {STEPS.map((s, idx) => {
            const Icon = s.icon;
            const isActive = step === s.number;
            const isCompleted = step > s.number;
            return (
              <div key={s.number} className="flex items-center flex-1 last:flex-none">
                <div className="flex flex-col items-center">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-all ${
                      isCompleted
                        ? 'bg-success text-white'
                        : isActive
                          ? 'bg-primary text-white shadow-md shadow-primary/30'
                          : 'bg-gray-100 text-gray-400'
                    }`}
                  >
                    {isCompleted ? <Check className="w-5 h-5" /> : <Icon className="w-5 h-5" />}
                  </div>
                  <span
                    className={`text-xs font-medium mt-1.5 hidden sm:block ${
                      isActive ? 'text-primary' : isCompleted ? 'text-success' : 'text-gray-400'
                    }`}
                  >
                    {s.label}
                  </span>
                </div>
                {idx < STEPS.length - 1 && (
                  <div
                    className={`flex-1 h-0.5 mx-3 rounded-full transition-all ${
                      step > s.number ? 'bg-success' : 'bg-gray-200'
                    }`}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Form Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.25 }}
        >
          {/* Step 1: Sender Details */}
          {step === 1 && (
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 sm:p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-1 flex items-center gap-2">
                <User className="w-5 h-5 text-primary" />
                Sender Details
              </h2>
              <p className="text-sm text-gray-500 mb-5">Enter the sender's contact information</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Full Name <span className="text-danger">*</span>
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      value={form.sender.name}
                      onChange={(e) => updateSender('name', e.target.value)}
                      placeholder="Enter sender name"
                      className={`${fieldClass('sender.name')} pl-10`}
                    />
                  </div>
                  {touched['sender.name'] && errors['sender.name'] && (
                    <p className="text-xs text-danger mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> Name is required
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Phone Number <span className="text-danger">*</span>
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="tel"
                      value={form.sender.phone}
                      onChange={(e) => updateSender('phone', e.target.value)}
                      placeholder="+234 800 000 0000"
                      className={`${fieldClass('sender.phone')} pl-10`}
                    />
                  </div>
                  {touched['sender.phone'] && errors['sender.phone'] && (
                    <p className="text-xs text-danger mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> Phone is required
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="email"
                      value={form.sender.email}
                      onChange={(e) => updateSender('email', e.target.value)}
                      placeholder="sender@example.com"
                      className={`${fieldClass('sender.email')} pl-10`}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    City <span className="text-danger">*</span>
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <select
                      value={form.sender.city}
                      onChange={(e) => updateSender('city', e.target.value)}
                      className={`${fieldClass('sender.city')} pl-10 appearance-none cursor-pointer`}
                    >
                      <option value="">Select city</option>
                      {NIGERIAN_CITIES.map((city) => (
                        <option key={city} value={city}>
                          {city}
                        </option>
                      ))}
                    </select>
                  </div>
                  {touched['sender.city'] && errors['sender.city'] && (
                    <p className="text-xs text-danger mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> City is required
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Address <span className="text-danger">*</span>
                  </label>
                  <div className="relative">
                    <Home className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                    <textarea
                      value={form.sender.address}
                      onChange={(e) => updateSender('address', e.target.value)}
                      placeholder="Enter full address"
                      rows={2}
                      className={`${fieldClass('sender.address')} pl-10 resize-none`}
                    />
                  </div>
                  {touched['sender.address'] && errors['sender.address'] && (
                    <p className="text-xs text-danger mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> Address is required
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Receiver Details */}
          {step === 2 && (
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 sm:p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-1 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-primary" />
                Receiver Details
              </h2>
              <p className="text-sm text-gray-500 mb-5">Enter the receiver's contact information</p>

              {/* International Toggle */}
              <div className="flex items-center gap-3 mb-5 p-3 bg-blue-50 rounded-lg border border-blue-100">
                <Globe className="w-5 h-5 text-primary" />
                <span className="text-sm font-medium text-gray-700 flex-1">International Shipment</span>
                <button
                  type="button"
                  onClick={() => updateField('isInternational', !form.isInternational)}
                  className={`relative w-11 h-6 rounded-full transition-colors ${
                    form.isInternational ? 'bg-primary' : 'bg-gray-300'
                  }`}
                >
                  <span
                    className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${
                      form.isInternational ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Full Name <span className="text-danger">*</span>
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      value={form.receiver.name}
                      onChange={(e) => updateReceiver('name', e.target.value)}
                      placeholder="Enter receiver name"
                      className={`${fieldClass('receiver.name')} pl-10`}
                    />
                  </div>
                  {touched['receiver.name'] && errors['receiver.name'] && (
                    <p className="text-xs text-danger mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> Name is required
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Phone Number <span className="text-danger">*</span>
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="tel"
                      value={form.receiver.phone}
                      onChange={(e) => updateReceiver('phone', e.target.value)}
                      placeholder="+234 800 000 0000"
                      className={`${fieldClass('receiver.phone')} pl-10`}
                    />
                  </div>
                  {touched['receiver.phone'] && errors['receiver.phone'] && (
                    <p className="text-xs text-danger mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> Phone is required
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="email"
                      value={form.receiver.email}
                      onChange={(e) => updateReceiver('email', e.target.value)}
                      placeholder="receiver@example.com"
                      className={`${fieldClass('receiver.email')} pl-10`}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    City <span className="text-danger">*</span>
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    {form.isInternational ? (
                      <input
                        type="text"
                        value={form.receiver.city}
                        onChange={(e) => updateReceiver('city', e.target.value)}
                        placeholder="Enter city name"
                        className={`${fieldClass('receiver.city')} pl-10`}
                      />
                    ) : (
                      <select
                        value={form.receiver.city}
                        onChange={(e) => updateReceiver('city', e.target.value)}
                        className={`${fieldClass('receiver.city')} pl-10 appearance-none cursor-pointer`}
                      >
                        <option value="">Select city</option>
                        {NIGERIAN_CITIES.map((city) => (
                          <option key={city} value={city}>
                            {city}
                          </option>
                        ))}
                      </select>
                    )}
                  </div>
                  {touched['receiver.city'] && errors['receiver.city'] && (
                    <p className="text-xs text-danger mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> City is required
                    </p>
                  )}
                </div>

                {form.isInternational && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Country <span className="text-danger">*</span>
                    </label>
                    <div className="relative">
                      <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input
                        type="text"
                        value={form.receiver.country}
                        onChange={(e) => updateReceiver('country', e.target.value)}
                        placeholder="Enter country"
                        className={`${fieldClass('receiver.country')} pl-10`}
                      />
                    </div>
                    {touched['receiver.country'] && errors['receiver.country'] && (
                      <p className="text-xs text-danger mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> Country is required
                      </p>
                    )}
                  </div>
                )}

                <div className={form.isInternational ? '' : 'sm:col-span-2'}>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Address <span className="text-danger">*</span>
                  </label>
                  <div className="relative">
                    <Home className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                    <textarea
                      value={form.receiver.address}
                      onChange={(e) => updateReceiver('address', e.target.value)}
                      placeholder="Enter full address"
                      rows={2}
                      className={`${fieldClass('receiver.address')} pl-10 resize-none`}
                    />
                  </div>
                  {touched['receiver.address'] && errors['receiver.address'] && (
                    <p className="text-xs text-danger mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> Address is required
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Package Details */}
          {step === 3 && (
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 sm:p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-1 flex items-center gap-2">
                <Package className="w-5 h-5 text-primary" />
                Package Details
              </h2>
              <p className="text-sm text-gray-500 mb-5">Select package type and service options</p>

              {/* Package Type */}
              <div className="mb-5">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Package Type <span className="text-danger">*</span>
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {PACKAGE_TYPES.map((pkg) => (
                    <button
                      key={pkg.id}
                      type="button"
                      onClick={() => updateField('packageType', pkg.id)}
                      className={`flex flex-col items-center gap-1.5 p-4 rounded-xl border-2 transition-all text-center ${
                        form.packageType === pkg.id
                          ? 'border-primary bg-blue-50 shadow-sm'
                          : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                      }`}
                    >
                      <span className="text-2xl">{pkg.icon}</span>
                      <span className="text-sm font-medium text-gray-900">{pkg.label}</span>
                      <span className="text-xs text-gray-500">Max {pkg.maxWeight}kg</span>
                    </button>
                  ))}
                </div>
                {touched['packageType'] && errors['packageType'] && (
                  <p className="text-xs text-danger mt-2 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> Please select a package type
                  </p>
                )}
              </div>

              {/* Service Type */}
              <div className="mb-5">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Service Type <span className="text-danger">*</span>
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {SERVICE_TYPES.map((svc) => (
                    <button
                      key={svc.id}
                      type="button"
                      onClick={() => updateField('serviceType', svc.id)}
                      className={`flex items-center gap-3 p-4 rounded-xl border-2 transition-all text-left ${
                        form.serviceType === svc.id
                          ? 'border-primary bg-blue-50 shadow-sm'
                          : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                      }`}
                    >
                      <div
                        className={`w-10 h-10 rounded-lg flex items-center justify-center text-sm font-bold ${
                          form.serviceType === svc.id
                            ? 'bg-primary text-white'
                            : 'bg-gray-100 text-gray-500'
                        }`}
                      >
                        {svc.multiplier}x
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-gray-900">{svc.label}</p>
                        <p className="text-xs text-gray-500">{svc.days}</p>
                      </div>
                    </button>
                  ))}
                </div>
                {touched['serviceType'] && errors['serviceType'] && (
                  <p className="text-xs text-danger mt-2 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> Please select a service type
                  </p>
                )}
              </div>

              {/* Weight, Description, Value */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Weight (kg) <span className="text-danger">*</span>
                  </label>
                  <div className="relative">
                    <Scale className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="number"
                      min="0.1"
                      step="0.1"
                      value={form.weight}
                      onChange={(e) => updateField('weight', e.target.value)}
                      placeholder="0.0"
                      className={`${fieldClass('weight')} pl-10`}
                    />
                  </div>
                  {touched['weight'] && errors['weight'] && (
                    <p className="text-xs text-danger mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> Valid weight required
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Description</label>
                  <div className="relative">
                    <FileText className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      value={form.description}
                      onChange={(e) => updateField('description', e.target.value)}
                      placeholder="Package contents"
                      className={`${fieldClass('description')} pl-10`}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Declared Value</label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="number"
                      min="0"
                      value={form.declaredValue}
                      onChange={(e) => updateField('declaredValue', e.target.value)}
                      placeholder="0"
                      className={`${fieldClass('declaredValue')} pl-10`}
                    />
                  </div>
                </div>
              </div>

              {/* Price Preview */}
              {price > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-5 p-4 bg-secondary/10 border border-secondary/20 rounded-xl flex items-center justify-between"
                >
                  <span className="text-sm font-medium text-gray-700">Estimated Price</span>
                  <span className="text-xl font-bold text-secondary">{formatNaira(price)}</span>
                </motion.div>
              )}
            </div>
          )}

          {/* Step 4: Review & Confirm */}
          {step === 4 && (
            <div className="space-y-4">
              {/* Sender Summary */}
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 sm:p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-semibold text-gray-900 flex items-center gap-2">
                    <User className="w-4 h-4 text-primary" />
                    Sender
                  </h3>
                  <button
                    onClick={() => setStep(1)}
                    className="text-xs font-medium text-primary hover:text-primary-dark transition-colors"
                  >
                    Edit
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                  <p className="text-gray-700">
                    <span className="text-gray-500">Name:</span> {form.sender.name}
                  </p>
                  <p className="text-gray-700">
                    <span className="text-gray-500">Phone:</span> {form.sender.phone}
                  </p>
                  {form.sender.email && (
                    <p className="text-gray-700">
                      <span className="text-gray-500">Email:</span> {form.sender.email}
                    </p>
                  )}
                  <p className="text-gray-700">
                    <span className="text-gray-500">City:</span> {form.sender.city}
                  </p>
                  <p className="text-gray-700 sm:col-span-2">
                    <span className="text-gray-500">Address:</span> {form.sender.address}
                  </p>
                </div>
              </div>

              {/* Receiver Summary */}
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 sm:p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-semibold text-gray-900 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-primary" />
                    Receiver
                    {form.isInternational && (
                      <span className="bg-secondary/10 text-secondary text-xs font-semibold px-2 py-0.5 rounded-full">
                        International
                      </span>
                    )}
                  </h3>
                  <button
                    onClick={() => setStep(2)}
                    className="text-xs font-medium text-primary hover:text-primary-dark transition-colors"
                  >
                    Edit
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                  <p className="text-gray-700">
                    <span className="text-gray-500">Name:</span> {form.receiver.name}
                  </p>
                  <p className="text-gray-700">
                    <span className="text-gray-500">Phone:</span> {form.receiver.phone}
                  </p>
                  {form.receiver.email && (
                    <p className="text-gray-700">
                      <span className="text-gray-500">Email:</span> {form.receiver.email}
                    </p>
                  )}
                  <p className="text-gray-700">
                    <span className="text-gray-500">City:</span> {form.receiver.city}
                    {form.isInternational && form.receiver.country && `, ${form.receiver.country}`}
                  </p>
                  <p className="text-gray-700 sm:col-span-2">
                    <span className="text-gray-500">Address:</span> {form.receiver.address}
                  </p>
                </div>
              </div>

              {/* Package Summary */}
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 sm:p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-semibold text-gray-900 flex items-center gap-2">
                    <Package className="w-4 h-4 text-primary" />
                    Package
                  </h3>
                  <button
                    onClick={() => setStep(3)}
                    className="text-xs font-medium text-primary hover:text-primary-dark transition-colors"
                  >
                    Edit
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                  {selectedPackage && (
                    <p className="text-gray-700">
                      <span className="text-gray-500">Type:</span> {selectedPackage.icon} {selectedPackage.label}
                    </p>
                  )}
                  {selectedService && (
                    <p className="text-gray-700">
                      <span className="text-gray-500">Service:</span> {selectedService.label} ({selectedService.days})
                    </p>
                  )}
                  <p className="text-gray-700">
                    <span className="text-gray-500">Weight:</span> {form.weight} kg
                  </p>
                  {form.description && (
                    <p className="text-gray-700">
                      <span className="text-gray-500">Description:</span> {form.description}
                    </p>
                  )}
                  {form.declaredValue && (
                    <p className="text-gray-700">
                      <span className="text-gray-500">Declared Value:</span> {formatNaira(Number(form.declaredValue))}
                    </p>
                  )}
                </div>
              </div>

              {/* Price & Tracking */}
              <div className="bg-primary/5 border border-primary/20 rounded-xl p-5 sm:p-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Tracking Number</p>
                    <p className="text-lg font-bold text-primary font-mono">
                      {generatedTracking || generateTrackingNumber('STN')}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600 mb-1">Total Price</p>
                    <p className="text-2xl font-bold text-secondary">{formatNaira(price)}</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Navigation Buttons */}
      <div className="flex items-center justify-between mt-6">
        {step > 1 ? (
          <button
            onClick={handleBack}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-gray-700 border border-gray-200 rounded-xl hover:bg-gray-50 transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>
        ) : (
          <div />
        )}

        {step < 4 ? (
          <button
            onClick={handleNext}
            className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-semibold px-6 py-2.5 rounded-xl shadow-sm hover:shadow-md transition-all text-sm"
          >
            Next
            <ArrowRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            onClick={handleSubmit}
            className="inline-flex items-center gap-2 bg-success hover:bg-green-600 text-white font-semibold px-6 py-2.5 rounded-xl shadow-sm hover:shadow-md transition-all text-sm"
          >
            <Check className="w-4 h-4" />
            Create Shipment
          </button>
        )}
      </div>

      {/* Success Modal */}
      <AnimatePresence>
        {showSuccess && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4"
              onClick={() => setShowSuccess(false)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 sm:p-8 relative"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={() => setShowSuccess(false)}
                  className="absolute top-4 right-4 p-1 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <X className="w-5 h-5 text-gray-400" />
                </button>

                {/* Success Icon */}
                <div className="flex justify-center mb-5">
                  <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center">
                    <Check className="w-8 h-8 text-success" />
                  </div>
                </div>

                <h2 className="text-xl font-bold text-gray-900 text-center mb-2">
                  Shipment Created!
                </h2>
                <p className="text-sm text-gray-500 text-center mb-5">
                  Your shipment has been created successfully and is ready for pickup.
                </p>

                {/* Tracking Number */}
                <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 mb-5 text-center">
                  <p className="text-xs text-gray-500 mb-1">Tracking Number</p>
                  <p className="text-xl font-bold text-primary font-mono">{generatedTracking}</p>
                </div>

                {/* QR Code Placeholder */}
                <div className="flex justify-center mb-5">
                  <div className="w-32 h-32 bg-gray-100 border-2 border-dashed border-gray-300 rounded-xl flex flex-col items-center justify-center">
                    <QrCode className="w-10 h-10 text-gray-400 mb-1" />
                    <span className="text-xs text-gray-400">QR Code</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => {
                      setShowSuccess(false);
                      navigate('/dashboard/shipments');
                    }}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium border border-gray-200 rounded-xl text-gray-700 hover:bg-gray-50 transition-all"
                  >
                    <Printer className="w-4 h-4" />
                    Print Label
                  </button>
                  <button
                    onClick={handleCreateAnother}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold bg-primary hover:bg-primary-dark text-white rounded-xl transition-all"
                  >
                    <PlusCircle className="w-4 h-4" />
                    Create Another
                  </button>
                </div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
