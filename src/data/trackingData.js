export const SHIPMENT_STATUSES = {
  PENDING: { label: 'Pending Pickup', color: 'bg-gray-100 text-gray-700', dot: 'bg-gray-400' },
  PICKED_UP: { label: 'Picked Up', color: 'bg-blue-100 text-blue-700', dot: 'bg-blue-500' },
  IN_TRANSIT: { label: 'In Transit', color: 'bg-yellow-100 text-yellow-700', dot: 'bg-yellow-500' },
  AT_HUB: { label: 'At Hub', color: 'bg-purple-100 text-purple-700', dot: 'bg-purple-500' },
  OUT_FOR_DELIVERY: { label: 'Out for Delivery', color: 'bg-orange-100 text-orange-700', dot: 'bg-orange-500' },
  DELIVERED: { label: 'Delivered', color: 'bg-green-100 text-green-700', dot: 'bg-green-500' },
  RETURNED: { label: 'Returned', color: 'bg-red-100 text-red-700', dot: 'bg-red-500' },
  ON_HOLD: { label: 'On Hold', color: 'bg-amber-100 text-amber-700', dot: 'bg-amber-500' },
};

export const NIGERIAN_CITIES = [
  'Lagos', 'Abuja', 'Port Harcourt', 'Kano', 'Ibadan', 'Kaduna', 'Benin City',
  'Enugu', 'Warri', 'Ilorin', 'Jos', 'Owerri', 'Abeokuta', 'Onitsha',
  'Calabar', 'Uyo', 'Akure', 'Maiduguri', 'Sokoto', 'Aba',
];

export const INTERNATIONAL_CITIES = [
  { city: 'London', country: 'UK' },
  { city: 'Dubai', country: 'UAE' },
  { city: 'Guangzhou', country: 'China' },
  { city: 'New York', country: 'USA' },
  { city: 'Johannesburg', country: 'South Africa' },
  { city: 'Accra', country: 'Ghana' },
  { city: 'Nairobi', country: 'Kenya' },
  { city: 'Istanbul', country: 'Turkey' },
];

export const PACKAGE_TYPES = [
  { id: 'document', label: 'Document', icon: '📄', maxWeight: 2 },
  { id: 'small_parcel', label: 'Small Parcel', icon: '📦', maxWeight: 5 },
  { id: 'medium_parcel', label: 'Medium Parcel', icon: '📦', maxWeight: 20 },
  { id: 'large_parcel', label: 'Large Parcel', icon: '📦', maxWeight: 50 },
  { id: 'freight', label: 'Freight', icon: '🚛', maxWeight: 500 },
  { id: 'pallet', label: 'Pallet', icon: '🏗️', maxWeight: 1000 },
];

export const SERVICE_TYPES = [
  { id: 'standard', label: 'Standard', days: '3-5 business days', multiplier: 1 },
  { id: 'express', label: 'Express', days: '1-2 business days', multiplier: 1.8 },
  { id: 'same_day', label: 'Same Day', days: 'Same day delivery', multiplier: 3 },
  { id: 'international', label: 'International', days: '7-14 business days', multiplier: 2.5 },
];

function seededRand(seed) {
  let s = seed;
  return function() {
    s = (s * 1103515245 + 12345) & 0x7fffffff;
    return s / 0x7fffffff;
  };
}

export function generateTrackingNumber(prefix = 'STN') {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = prefix;
  for (let i = 0; i < 10; i++) {
    result += chars[Math.floor(Math.random() * chars.length)];
  }
  return result;
}

export const LOGISTICS_COMPANIES = [
  { id: 'gig', name: 'GIG Logistics', code: 'GIG', logo: '🚚', color: '#E74C3C', activeShipments: 12450, agents: 340, rating: 4.6 },
  { id: 'kwik', name: 'Kwik Delivery', code: 'KWK', logo: '⚡', color: '#3498DB', activeShipments: 8200, agents: 220, rating: 4.4 },
  { id: 'sendbox', name: 'Sendbox', code: 'SBX', logo: '📦', color: '#2ECC71', activeShipments: 5600, agents: 150, rating: 4.3 },
  { id: 'topship', name: 'Topship', code: 'TSP', logo: '🚢', color: '#9B59B6', activeShipments: 3400, agents: 90, rating: 4.5 },
  { id: 'redstar', name: 'Red Star Express', code: 'RSE', logo: '⭐', color: '#E67E22', activeShipments: 9800, agents: 280, rating: 4.2 },
  { id: 'courierplus', name: 'CourierPlus', code: 'CPL', logo: '➕', color: '#1ABC9C', activeShipments: 4200, agents: 120, rating: 4.1 },
];

const SENDER_NAMES = [
  'Adebayo Electronics', 'Chioma Fashion Hub', 'Musa Trading Co.', 'Blessing Cosmetics',
  'Ibrahim Auto Parts', 'Funke Fabrics', 'Emeka Phones', 'Aisha General Stores',
  'Taiwo Bookshop', 'Nkechi Furniture', 'Ahmed Textiles', 'Grace Pharmacy',
  'Victor Hardware', 'Fatima Foods', 'Olawale Tech Solutions',
];

const RECEIVER_NAMES = [
  'John Okafor', 'Amina Yusuf', 'David Eze', 'Khadija Bello', 'Peter Nwankwo',
  'Zainab Ibrahim', 'Samuel Adeyemi', 'Hauwa Garba', 'Michael Obi', 'Rashida Sani',
  'Emmanuel Udoh', 'Mariam Lawal', 'Anthony Ife', 'Bilkisu Danjuma', 'Tunde Bakare',
];

function generateTrackingHistory(status, origin, destination, createdDate) {
  const events = [];
  const d = new Date(createdDate);

  events.push({
    status: 'PENDING',
    location: origin,
    timestamp: d.toISOString(),
    description: `Shipment order created. Awaiting pickup from ${origin}.`,
    updatedBy: 'System',
  });

  if (status === 'PENDING') return events;

  d.setHours(d.getHours() + 3);
  events.push({
    status: 'PICKED_UP',
    location: origin,
    timestamp: d.toISOString(),
    description: `Package picked up from sender in ${origin}.`,
    updatedBy: 'Driver - Bola Akinwale',
  });

  if (status === 'PICKED_UP') return events;

  d.setHours(d.getHours() + 6);
  events.push({
    status: 'IN_TRANSIT',
    location: origin,
    timestamp: d.toISOString(),
    description: `Package departed ${origin} sorting facility.`,
    updatedBy: 'Hub Operator',
  });

  if (status === 'IN_TRANSIT') return events;

  d.setHours(d.getHours() + 12);
  events.push({
    status: 'AT_HUB',
    location: destination === origin ? origin : 'Transit Hub',
    timestamp: d.toISOString(),
    description: `Package arrived at ${destination} distribution center.`,
    updatedBy: 'Hub Operator',
  });

  if (status === 'AT_HUB') return events;

  d.setHours(d.getHours() + 4);
  events.push({
    status: 'OUT_FOR_DELIVERY',
    location: destination,
    timestamp: d.toISOString(),
    description: `Package out for delivery in ${destination}.`,
    updatedBy: 'Driver - Chidi Nwosu',
  });

  if (status === 'OUT_FOR_DELIVERY') return events;

  d.setHours(d.getHours() + 3);
  events.push({
    status: 'DELIVERED',
    location: destination,
    timestamp: d.toISOString(),
    description: `Package delivered successfully. Signed by receiver.`,
    updatedBy: 'Driver - Chidi Nwosu',
  });

  return events;
}

export function generateSampleShipments(count = 25) {
  const statuses = ['PENDING', 'PICKED_UP', 'IN_TRANSIT', 'AT_HUB', 'OUT_FOR_DELIVERY', 'DELIVERED', 'DELIVERED', 'DELIVERED'];
  const shipments = [];
  const rng = seededRand(42);

  for (let i = 0; i < count; i++) {
    const company = LOGISTICS_COMPANIES[Math.floor(rng() * LOGISTICS_COMPANIES.length)];
    const origin = NIGERIAN_CITIES[Math.floor(rng() * NIGERIAN_CITIES.length)];
    let destination = NIGERIAN_CITIES[Math.floor(rng() * NIGERIAN_CITIES.length)];
    while (destination === origin) destination = NIGERIAN_CITIES[Math.floor(rng() * NIGERIAN_CITIES.length)];

    const isInternational = rng() > 0.85;
    const intlDest = INTERNATIONAL_CITIES[Math.floor(rng() * INTERNATIONAL_CITIES.length)];
    const finalDest = isInternational ? `${intlDest.city}, ${intlDest.country}` : destination;

    const status = statuses[Math.floor(rng() * statuses.length)];
    const packageType = PACKAGE_TYPES[Math.floor(rng() * PACKAGE_TYPES.length)];
    const serviceType = isInternational ? SERVICE_TYPES[3] : SERVICE_TYPES[Math.floor(rng() * 3)];
    const weight = Math.round((rng() * packageType.maxWeight * 0.8 + 0.5) * 10) / 10;
    const basePrice = 1500 + weight * 200;
    const price = Math.round(basePrice * serviceType.multiplier / 100) * 100;

    const daysAgo = Math.floor(rng() * 14);
    const created = new Date(2026, 5, 20 - daysAgo);
    created.setHours(Math.floor(rng() * 12) + 7, Math.floor(rng() * 60));

    const trackingNumber = `${company.code}${String(2026).slice(2)}${String(6).padStart(2, '0')}${String(1000 + i).slice(1)}${String(Math.floor(rng() * 9000) + 1000)}`;

    shipments.push({
      id: `ship-${i}`,
      trackingNumber,
      company,
      sender: {
        name: SENDER_NAMES[Math.floor(rng() * SENDER_NAMES.length)],
        phone: `+234 ${800 + Math.floor(rng() * 100)} ${Math.floor(rng() * 9000 + 1000)} ${Math.floor(rng() * 900 + 100)}`,
        address: `${Math.floor(rng() * 200 + 1)} ${['Broad St', 'Marina Rd', 'Allen Ave', 'Aba Rd', 'Ahmadu Bello Way'][Math.floor(rng() * 5)]}, ${origin}`,
      },
      receiver: {
        name: RECEIVER_NAMES[Math.floor(rng() * RECEIVER_NAMES.length)],
        phone: `+234 ${800 + Math.floor(rng() * 100)} ${Math.floor(rng() * 9000 + 1000)} ${Math.floor(rng() * 900 + 100)}`,
        address: `${Math.floor(rng() * 200 + 1)} ${['Main St', 'Market Rd', 'Ring Rd', 'Station Rd', 'Airport Rd'][Math.floor(rng() * 5)]}, ${finalDest}`,
      },
      origin,
      destination: finalDest,
      isInternational,
      status,
      packageType,
      serviceType,
      weight,
      price,
      createdAt: created.toISOString(),
      estimatedDelivery: new Date(created.getTime() + (isInternational ? 10 : serviceType.id === 'express' ? 2 : serviceType.id === 'same_day' ? 0.5 : 4) * 86400000).toISOString().split('T')[0],
      history: generateTrackingHistory(status, origin, finalDest, created.toISOString()),
      description: ['Electronics', 'Clothing', 'Documents', 'Auto Parts', 'Food Items', 'Furniture', 'Cosmetics', 'Books', 'Phone Accessories', 'Fabrics'][Math.floor(rng() * 10)],
    });
  }

  return shipments.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

export const PLATFORM_STATS = {
  totalShipments: 2450000,
  activeShipments: 43800,
  deliveredToday: 8920,
  registeredCompanies: 156,
  totalAgents: 4200,
  coverageCities: 45,
  avgDeliveryTime: '2.3 days',
  customerSatisfaction: 94.7,
  onTimeDelivery: 96.2,
};

export const PRICING_PLANS = [
  {
    id: 'starter',
    name: 'Starter',
    price: 25000,
    period: 'month',
    description: 'Perfect for small logistics businesses',
    features: ['Up to 500 shipments/month', 'Basic tracking page', 'SMS notifications', 'Email support', '1 user account', 'Standard reports'],
    popular: false,
  },
  {
    id: 'business',
    name: 'Business',
    price: 75000,
    period: 'month',
    description: 'For growing logistics companies',
    features: ['Up to 5,000 shipments/month', 'Custom branded tracking page', 'SMS + Email notifications', 'Priority support', '10 user accounts', 'Advanced analytics', 'API access', 'Barcode scanning'],
    popular: true,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 200000,
    period: 'month',
    description: 'For large-scale operations',
    features: ['Unlimited shipments', 'White-label solution', 'SMS + Email + WhatsApp', '24/7 dedicated support', 'Unlimited users', 'Custom reports & BI', 'Full API access', 'Barcode & QR scanning', 'Multi-branch management', 'Integration support'],
    popular: false,
  },
];

export function formatNaira(amount) {
  if (amount >= 1000000000) return `₦${(amount / 1000000000).toFixed(1)}B`;
  if (amount >= 1000000) return `₦${(amount / 1000000).toFixed(1)}M`;
  if (amount >= 1000) return `₦${(amount / 1000).toFixed(0)}K`;
  return `₦${amount.toLocaleString()}`;
}

export function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-NG', { year: 'numeric', month: 'short', day: 'numeric' });
}

export function formatDateTime(dateStr) {
  return new Date(dateStr).toLocaleString('en-NG', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
}
