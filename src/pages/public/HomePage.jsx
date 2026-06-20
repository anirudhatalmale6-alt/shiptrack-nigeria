import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import {
  Search,
  MapPin,
  Bell,
  QrCode,
  Building2,
  BarChart3,
  Code2,
  UserPlus,
  PackagePlus,
  Truck,
  ArrowRight,
  ChevronRight,
  CheckCircle2,
  Globe,
  Shield,
  Zap,
  Star,
} from 'lucide-react';
import {
  PLATFORM_STATS,
  LOGISTICS_COMPANIES,
} from '@/data/trackingData';

/* ──────────────────────────────────────────────
   Animated counter hook
   ────────────────────────────────────────────── */
function useCounter(end, duration = 2000, startOnView = true) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    if (!startOnView || !inView) return;
    let start = 0;
    const increment = end / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [end, duration, inView, startOnView]);

  return { count, ref };
}

/* ──────────────────────────────────────────────
   Reusable fade-up wrapper
   ────────────────────────────────────────────── */
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: 'easeOut' },
  }),
};

const stagger = {
  visible: { transition: { staggerChildren: 0.12 } },
};

/* ──────────────────────────────────────────────
   HERO
   ────────────────────────────────────────────── */
function Hero() {
  const navigate = useNavigate();
  const [trackingInput, setTrackingInput] = useState('');

  function handleTrack(e) {
    e.preventDefault();
    const num = trackingInput.trim();
    if (num) navigate(`/track/${num}`);
  }

  return (
    <section className="gradient-hero relative overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute top-[-120px] right-[-80px] w-[400px] h-[400px] rounded-full bg-white/5 pointer-events-none" />
      <div className="absolute bottom-[-60px] left-[-60px] w-[260px] h-[260px] rounded-full bg-white/5 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 lg:py-40 text-center">
        <motion.div initial="hidden" animate="visible" variants={stagger}>
          <motion.h1
            variants={fadeUp}
            custom={0}
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight"
          >
            Track Every Shipment,
            <br />
            <span className="text-secondary">Anywhere in Nigeria</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            custom={1}
            className="mt-6 max-w-2xl mx-auto text-lg sm:text-xl text-blue-100 leading-relaxed"
          >
            Real-time shipment tracking for logistics companies of every size.
            Give your customers the visibility they deserve, from pickup to
            delivery.
          </motion.p>

          {/* Tracking input */}
          <motion.form
            variants={fadeUp}
            custom={2}
            onSubmit={handleTrack}
            className="mt-10 max-w-2xl mx-auto"
          >
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center bg-white rounded-xl sm:rounded-full shadow-2xl overflow-hidden">
              <div className="flex-1 flex items-center px-5 py-4">
                <Search className="w-5 h-5 text-gray-400 mr-3 shrink-0" />
                <input
                  type="text"
                  value={trackingInput}
                  onChange={(e) => setTrackingInput(e.target.value)}
                  placeholder="Enter tracking number"
                  className="w-full text-gray-800 text-lg placeholder-gray-400 outline-none bg-transparent"
                />
              </div>
              <button
                type="submit"
                className="gradient-orange text-white font-semibold text-lg px-10 py-4 sm:rounded-full hover:opacity-90 transition-opacity cursor-pointer"
              >
                Track
              </button>
            </div>
          </motion.form>

          <motion.p variants={fadeUp} custom={3} className="mt-4 text-blue-200 text-sm">
            Or try:{' '}
            <Link
              to="/track/GIG26060006498"
              className="underline hover:text-white transition-colors font-medium"
            >
              GIG26060006498
            </Link>
          </motion.p>

          {/* Hero stats */}
          <motion.div
            variants={fadeUp}
            custom={4}
            className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto"
          >
            {[
              { value: '2.4M+', label: 'Shipments Tracked' },
              { value: '156', label: 'Companies' },
              { value: '96.2%', label: 'On-Time Delivery' },
            ].map((s) => (
              <div
                key={s.label}
                className="bg-white/10 backdrop-blur rounded-xl px-6 py-5"
              >
                <div className="text-3xl font-bold text-white">{s.value}</div>
                <div className="text-blue-200 text-sm mt-1">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────────
   TRUSTED BY
   ────────────────────────────────────────────── */
function TrustedBy() {
  return (
    <section className="bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-sm font-semibold text-gray-400 uppercase tracking-widest mb-8"
        >
          Trusted by Nigeria&apos;s leading logistics companies
        </motion.p>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
          className="flex flex-wrap justify-center items-center gap-8 md:gap-14"
        >
          {LOGISTICS_COMPANIES.map((c) => (
            <motion.div
              key={c.id}
              variants={fadeUp}
              className="flex items-center gap-2 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <span className="text-2xl">{c.logo}</span>
              <span className="font-semibold text-lg">{c.name}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────────
   HOW IT WORKS
   ────────────────────────────────────────────── */
const steps = [
  {
    icon: UserPlus,
    title: 'Register Your Company',
    desc: 'Create your account in minutes. Set up your branded tracking page and configure notification preferences.',
  },
  {
    icon: PackagePlus,
    title: 'Create Shipments',
    desc: 'Generate unique tracking numbers, print QR-coded labels, and assign shipments to your delivery agents.',
  },
  {
    icon: Truck,
    title: 'Track & Deliver',
    desc: 'Customers track shipments in real-time. Automated SMS, email, and WhatsApp notifications at every checkpoint.',
  },
];

function HowItWorks() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
          className="text-center mb-16"
        >
          <motion.h2
            variants={fadeUp}
            className="text-3xl sm:text-4xl font-bold text-dark"
          >
            How It Works
          </motion.h2>
          <motion.p
            variants={fadeUp}
            custom={1}
            className="mt-4 text-gray-500 max-w-xl mx-auto text-lg"
          >
            Get started in three simple steps and transform how you manage
            deliveries.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
          className="grid grid-cols-1 md:grid-cols-3 gap-10"
        >
          {steps.map((s, i) => (
            <motion.div
              key={s.title}
              variants={fadeUp}
              custom={i}
              className="relative text-center"
            >
              {/* Step number */}
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 text-primary mb-6">
                <s.icon className="w-8 h-8" />
              </div>
              <div className="absolute top-0 right-0 md:right-auto md:left-[calc(50%+36px)] text-6xl font-extrabold text-gray-100 select-none pointer-events-none">
                {i + 1}
              </div>
              <h3 className="text-xl font-bold text-dark">{s.title}</h3>
              <p className="mt-3 text-gray-500 leading-relaxed">{s.desc}</p>

              {/* Connector arrow (hidden on last card and on mobile) */}
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-8 -right-5 text-gray-300">
                  <ChevronRight className="w-6 h-6" />
                </div>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────────
   FEATURES
   ────────────────────────────────────────────── */
const features = [
  {
    icon: MapPin,
    title: 'Real-Time Tracking',
    desc: 'Live status updates at every checkpoint. Know exactly where your package is, from pickup to doorstep.',
    color: 'text-primary bg-primary/10',
  },
  {
    icon: Bell,
    title: 'Smart Notifications',
    desc: 'Automated SMS, email, and WhatsApp alerts keep customers informed at every stage of delivery.',
    color: 'text-secondary bg-secondary/10',
  },
  {
    icon: QrCode,
    title: 'QR Code Labels',
    desc: 'Generate scannable QR codes for each shipment. Agents scan to update status instantly from any device.',
    color: 'text-accent bg-accent/10',
  },
  {
    icon: Building2,
    title: 'Multi-Branch',
    desc: 'Manage multiple pickup points and branches from a single dashboard with role-based access control.',
    color: 'text-success bg-success/10',
  },
  {
    icon: BarChart3,
    title: 'Analytics Dashboard',
    desc: 'Delivery metrics, agent performance insights, and revenue reports all in one powerful view.',
    color: 'text-info bg-info/10',
  },
  {
    icon: Code2,
    title: 'API Integration',
    desc: 'Connect ShipTrack Nigeria with your existing systems via our well-documented RESTful API.',
    color: 'text-warning bg-warning/10',
  },
];

function Features() {
  return (
    <section className="py-20 md:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
          className="text-center mb-16"
        >
          <motion.h2
            variants={fadeUp}
            className="text-3xl sm:text-4xl font-bold text-dark"
          >
            Everything You Need to Manage Deliveries
          </motion.h2>
          <motion.p
            variants={fadeUp}
            custom={1}
            className="mt-4 text-gray-500 max-w-xl mx-auto text-lg"
          >
            Powerful features built specifically for Nigerian logistics
            operations.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              variants={fadeUp}
              custom={i}
              className="bg-white rounded-2xl p-8 card-hover border border-gray-100"
            >
              <div
                className={`inline-flex items-center justify-center w-14 h-14 rounded-xl ${f.color} mb-5`}
              >
                <f.icon className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-bold text-dark">{f.title}</h3>
              <p className="mt-2 text-gray-500 leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────────
   STATS SECTION (animated counters)
   ────────────────────────────────────────────── */
function StatCard({ value, suffix = '', label }) {
  const { count, ref } = useCounter(value, 2200);

  function formatCount(n) {
    if (n >= 1000000) return (n / 1000000).toFixed(1) + 'M';
    if (n >= 1000) return (n / 1000).toFixed(1) + 'K';
    return n.toLocaleString();
  }

  return (
    <div ref={ref} className="text-center">
      <div className="text-4xl md:text-5xl font-extrabold text-white">
        {formatCount(count)}
        {suffix}
      </div>
      <div className="mt-2 text-blue-200 text-sm font-medium">{label}</div>
    </div>
  );
}

function StatsSection() {
  const stats = [
    { value: PLATFORM_STATS.totalShipments, suffix: '+', label: 'Total Shipments' },
    { value: PLATFORM_STATS.activeShipments, suffix: '', label: 'Active Shipments' },
    { value: PLATFORM_STATS.registeredCompanies, suffix: '', label: 'Companies' },
    { value: PLATFORM_STATS.coverageCities, suffix: '+', label: 'Cities Covered' },
    { value: PLATFORM_STATS.customerSatisfaction, suffix: '%', label: 'Customer Satisfaction' },
  ];

  return (
    <section className="gradient-hero py-20 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
          className="grid grid-cols-2 md:grid-cols-5 gap-10 md:gap-6"
        >
          {stats.map((s) => (
            <motion.div key={s.label} variants={fadeUp}>
              <StatCard {...s} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────────
   WHY CHOOSE US
   ────────────────────────────────────────────── */
function WhyChooseUs() {
  const points = [
    { icon: Globe, text: 'Built specifically for the Nigerian market and logistics ecosystem' },
    { icon: Zap, text: 'Lightning-fast setup - start tracking shipments in under 5 minutes' },
    { icon: Shield, text: 'Enterprise-grade security with encrypted data and role-based access' },
    { icon: Star, text: 'Dedicated support team that understands Nigerian logistics challenges' },
  ];

  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.h2
              variants={fadeUp}
              className="text-3xl sm:text-4xl font-bold text-dark"
            >
              Why Logistics Companies
              <br />
              Choose <span className="text-primary">ShipTrack Nigeria</span>
            </motion.h2>
            <motion.p
              variants={fadeUp}
              custom={1}
              className="mt-5 text-gray-500 text-lg leading-relaxed"
            >
              We understand the unique challenges of Nigerian logistics. From
              last-mile delivery in Lagos traffic to inter-state freight
              management, our platform is purpose-built for this market.
            </motion.p>

            <motion.div variants={stagger} className="mt-8 space-y-5">
              {points.map((p, i) => (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  custom={i + 2}
                  className="flex items-start gap-4"
                >
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                    <p.icon className="w-5 h-5" />
                  </div>
                  <p className="text-gray-600 leading-relaxed pt-1.5">
                    {p.text}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right side - illustrative metrics card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="bg-gray-50 rounded-3xl p-8 md:p-10 border border-gray-100"
          >
            <h3 className="text-lg font-bold text-dark mb-6">
              Platform Performance
            </h3>
            {[
              { label: 'On-Time Delivery Rate', pct: PLATFORM_STATS.onTimeDelivery },
              { label: 'Customer Satisfaction', pct: PLATFORM_STATS.customerSatisfaction },
              { label: 'Platform Uptime', pct: 99.9 },
            ].map((m) => (
              <div key={m.label} className="mb-5 last:mb-0">
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="text-gray-600 font-medium">{m.label}</span>
                  <span className="font-bold text-dark">{m.pct}%</span>
                </div>
                <div className="h-2.5 bg-gray-200 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${m.pct}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, ease: 'easeOut' }}
                    className="h-full rounded-full bg-primary"
                  />
                </div>
              </div>
            ))}

            <div className="mt-8 grid grid-cols-3 gap-4 text-center">
              {[
                { v: '2.3', unit: 'days', l: 'Avg Delivery' },
                { v: '45+', unit: '', l: 'Cities' },
                { v: '4.2K', unit: '', l: 'Agents' },
              ].map((m) => (
                <div key={m.l} className="bg-white rounded-xl p-4 border border-gray-100">
                  <div className="text-2xl font-bold text-primary">
                    {m.v}
                    {m.unit && (
                      <span className="text-sm font-medium text-gray-400 ml-0.5">
                        {m.unit}
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-gray-500 mt-1">{m.l}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────────
   CTA
   ────────────────────────────────────────────── */
function CTA() {
  return (
    <section className="py-20 md:py-28 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
        >
          <motion.h2
            variants={fadeUp}
            className="text-3xl sm:text-4xl font-bold text-dark"
          >
            Ready to Modernize Your Logistics?
          </motion.h2>
          <motion.p
            variants={fadeUp}
            custom={1}
            className="mt-5 text-gray-500 text-lg max-w-xl mx-auto"
          >
            Join 156+ logistics companies already using ShipTrack Nigeria to
            deliver faster, track smarter, and delight their customers.
          </motion.p>

          <motion.div
            variants={fadeUp}
            custom={2}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              to="/register"
              className="inline-flex items-center gap-2 gradient-orange text-white font-semibold text-lg px-8 py-4 rounded-full hover:opacity-90 transition-opacity"
            >
              Start Free Trial
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 bg-white text-dark font-semibold text-lg px-8 py-4 rounded-full border border-gray-200 hover:border-gray-300 transition-colors"
            >
              Book a Demo
            </Link>
          </motion.div>

          <motion.div
            variants={fadeUp}
            custom={3}
            className="mt-6 flex items-center justify-center gap-6 text-sm text-gray-400"
          >
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-success" /> No credit card
              required
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-success" /> 14-day free
              trial
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────────
   PAGE
   ────────────────────────────────────────────── */
export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustedBy />
      <HowItWorks />
      <Features />
      <StatsSection />
      <WhyChooseUs />
      <CTA />
    </>
  );
}
