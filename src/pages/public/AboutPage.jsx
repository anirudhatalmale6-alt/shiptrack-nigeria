import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Package,
  Building2,
  MapPin,
  TrendingUp,
  Users,
  Truck,
  ScanBarcode,
  Phone,
  Mail,
  ArrowRight,
  Target,
  Eye,
  ShieldCheck,
  Clock,
  HeartHandshake,
  Star,
  Globe,
  CheckCircle2,
} from 'lucide-react';
import { PLATFORM_STATS, LOGISTICS_COMPANIES } from '@/data/trackingData';

const TEAM_MEMBERS = [
  {
    name: 'Adebayo Ogunlesi',
    title: 'Chief Executive Officer',
    initials: 'AO',
    color: 'bg-blue-600',
    bio: 'Former logistics operations director at a leading Nigerian courier company with 12+ years transforming supply chains across West Africa.',
  },
  {
    name: 'Ngozi Ekejiuba',
    title: 'Chief Technology Officer',
    initials: 'NE',
    color: 'bg-orange-500',
    bio: 'Ex-Andela engineer and Stanford CS grad who built real-time tracking systems handling millions of events daily.',
  },
  {
    name: 'Ibrahim Musa',
    title: 'Head of Operations',
    initials: 'IM',
    color: 'bg-green-600',
    bio: 'Supply chain specialist who managed last-mile delivery networks across 30+ Nigerian cities before joining ShipTrack.',
  },
  {
    name: 'Amara Okafor',
    title: 'Head of Sales',
    initials: 'AO',
    color: 'bg-purple-600',
    bio: 'SaaS growth leader who has helped 200+ African businesses adopt technology solutions to scale their operations.',
  },
];

const STAKEHOLDER_BENEFITS = [
  {
    title: 'Logistics Companies',
    icon: Building2,
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-100',
    benefits: [
      'Reduce customer call volume by up to 60%',
      'Improve on-time delivery rates with real-time visibility',
      'Automate status updates and notifications',
      'Get actionable analytics on fleet performance',
      'Manage multiple branches from one dashboard',
    ],
  },
  {
    title: 'Customers',
    icon: Users,
    color: 'text-orange-600',
    bgColor: 'bg-orange-50',
    borderColor: 'border-orange-100',
    benefits: [
      'Track shipments in real time, no phone calls needed',
      'Receive instant SMS and email status updates',
      'Get accurate estimated delivery times',
      'Access tracking history for all past shipments',
      'Peace of mind knowing exactly where packages are',
    ],
  },
  {
    title: 'Drivers & Agents',
    icon: Truck,
    color: 'text-green-600',
    bgColor: 'bg-green-50',
    borderColor: 'border-green-100',
    benefits: [
      'Update shipment status easily from mobile devices',
      'Scan barcodes and QR codes for instant updates',
      'Access optimized delivery routes',
      'Digital proof of delivery with signature capture',
      'Reduce paperwork and manual data entry',
    ],
  },
];

function StatCard({ icon: Icon, value, label, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="text-center p-6"
    >
      <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-blue-100 text-blue-600 mb-4">
        <Icon className="w-7 h-7" />
      </div>
      <div className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-1">{value}</div>
      <div className="text-sm text-gray-500 font-medium">{label}</div>
    </motion.div>
  );
}

export default function AboutPage() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-gray-50 via-blue-50/40 to-orange-50/30 pt-16 pb-24">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-10 right-20 w-80 h-80 bg-blue-200/20 rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-10 w-72 h-72 bg-orange-200/15 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-sm font-medium mb-6">
              <Globe className="w-3.5 h-3.5" />
              Our Story
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 tracking-tight mb-6">
              Transforming{' '}
              <span className="bg-gradient-to-r from-blue-600 to-blue-500 bg-clip-text text-transparent">
                Logistics
              </span>{' '}
              in Nigeria
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              We are building the infrastructure that connects every logistics company, driver,
              and customer in Nigeria through one unified tracking platform.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Problem Statement */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 text-red-600 text-sm font-medium mb-4">
                <Target className="w-3.5 h-3.5" />
                The Problem
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6 leading-tight">
                Nigeria moves 2 billion packages annually, but tracking is still broken
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                Most logistics companies in Nigeria still track shipments with phone calls and
                WhatsApp messages. Customers call dispatch offices multiple times a day asking
                &ldquo;where is my package?&rdquo; &mdash; and dispatchers spend more time answering
                phones than managing deliveries.
              </p>
              <div className="space-y-4">
                {[
                  'Customer service lines jammed with tracking inquiries',
                  'No real-time visibility into shipment locations',
                  'Manual record-keeping leading to lost packages',
                  'Zero data analytics to improve operations',
                ].map((problem, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center shrink-0 mt-0.5">
                      <span className="w-2 h-2 rounded-full bg-red-500" />
                    </div>
                    <span className="text-gray-700">{problem}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
            >
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-50 text-green-600 text-sm font-medium mb-4">
                <CheckCircle2 className="w-3.5 h-3.5" />
                The Solution
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6 leading-tight">
                One platform for every shipment, every company, every city
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                ShipTrack Nigeria provides a unified digital tracking platform that any logistics
                company can adopt in minutes. From pickup to delivery, every status update is
                captured, shared, and analyzed automatically.
              </p>
              <div className="space-y-4">
                {[
                  'Real-time GPS tracking and automated status updates',
                  'Branded tracking pages customers can check themselves',
                  'Instant SMS, email, and WhatsApp notifications',
                  'Powerful analytics dashboards for data-driven decisions',
                ].map((solution, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle2 className="w-4 h-4 text-green-600" />
                    </div>
                    <span className="text-gray-700">{solution}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-gray-50 border-y border-gray-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-10"
          >
            <h2 className="text-3xl font-bold text-gray-900">Our Impact in Numbers</h2>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <StatCard
              icon={Building2}
              value={`${PLATFORM_STATS.registeredCompanies}+`}
              label="Companies Served"
              delay={0}
            />
            <StatCard
              icon={Package}
              value={`${(PLATFORM_STATS.totalShipments / 1000000).toFixed(1)}M+`}
              label="Shipments Tracked"
              delay={0.1}
            />
            <StatCard
              icon={MapPin}
              value={`${PLATFORM_STATS.coverageCities}+`}
              label="Cities Covered"
              delay={0.2}
            />
            <StatCard
              icon={Star}
              value={`${PLATFORM_STATS.customerSatisfaction}%`}
              label="Satisfaction Rate"
              delay={0.3}
            />
          </div>
        </div>
      </section>

      {/* Stakeholder Benefits */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-14"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Built for Everyone in the Chain
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              ShipTrack creates value at every level of the logistics ecosystem.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {STAKEHOLDER_BENEFITS.map((stakeholder, index) => {
              const Icon = stakeholder.icon;
              return (
                <motion.div
                  key={stakeholder.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`rounded-2xl border ${stakeholder.borderColor} ${stakeholder.bgColor} p-8`}
                >
                  <div
                    className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-white ${stakeholder.color} shadow-sm mb-5`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-5">{stakeholder.title}</h3>
                  <ul className="space-y-3">
                    {stakeholder.benefits.map((benefit, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle2
                          className={`w-5 h-5 shrink-0 mt-0.5 ${stakeholder.color}`}
                        />
                        <span className="text-sm text-gray-700 leading-relaxed">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Companies Using ShipTrack */}
      <section className="py-16 bg-gray-50 border-y border-gray-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-10"
          >
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
              Trusted by Leading Logistics Companies
            </h2>
            <p className="text-gray-500">
              {PLATFORM_STATS.registeredCompanies}+ companies rely on ShipTrack every day
            </p>
          </motion.div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {LOGISTICS_COMPANIES.map((company, index) => (
              <motion.div
                key={company.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="flex flex-col items-center gap-2 p-4 bg-white rounded-xl border border-gray-100 shadow-sm"
              >
                <span className="text-3xl">{company.logo}</span>
                <span className="text-xs font-semibold text-gray-700 text-center">
                  {company.name}
                </span>
                <div className="flex items-center gap-1">
                  <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                  <span className="text-xs text-gray-500">{company.rating}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-14"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Meet Our Leadership Team
            </h2>
            <p className="text-gray-600 text-lg max-w-xl mx-auto">
              Experienced operators and engineers passionate about solving logistics in Africa.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {TEAM_MEMBERS.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center group"
              >
                <div
                  className={`w-24 h-24 ${member.color} rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-lg group-hover:scale-105 transition-transform duration-300`}
                >
                  <span className="text-2xl font-bold text-white">{member.initials}</span>
                </div>
                <h3 className="text-lg font-bold text-gray-900">{member.name}</h3>
                <p className="text-sm font-medium text-blue-600 mb-3">{member.title}</p>
                <p className="text-sm text-gray-500 leading-relaxed">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-14"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Our Core Values</h2>
            <p className="text-gray-600 text-lg max-w-xl mx-auto">
              The principles that guide everything we build.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Eye,
                title: 'Transparency',
                desc: 'Every shipment should be visible. No black boxes, no guessing.',
                color: 'text-blue-600',
                bg: 'bg-blue-50',
              },
              {
                icon: ShieldCheck,
                title: 'Reliability',
                desc: '99.9% uptime because logistics never sleeps.',
                color: 'text-green-600',
                bg: 'bg-green-50',
              },
              {
                icon: Clock,
                title: 'Speed',
                desc: 'Updates in seconds, not hours. Real-time is the only time.',
                color: 'text-orange-600',
                bg: 'bg-orange-50',
              },
              {
                icon: HeartHandshake,
                title: 'Partnership',
                desc: 'We grow when our logistics partners grow. Your success is ours.',
                color: 'text-purple-600',
                bg: 'bg-purple-50',
              },
            ].map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div
                    className={`inline-flex items-center justify-center w-12 h-12 rounded-xl ${value.bg} ${value.color} mb-4`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{value.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{value.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Get in Touch</h2>
            <p className="text-gray-600 text-lg">
              Have questions? We would love to hear from you.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            <div className="flex flex-col items-center text-center p-8 bg-gray-50 rounded-2xl border border-gray-100">
              <div className="w-14 h-14 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center mb-4">
                <MapPin className="w-7 h-7" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Office Address</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                14 Idowu Taylor Street,
                <br />
                Victoria Island, Lagos,
                <br />
                Nigeria
              </p>
            </div>

            <div className="flex flex-col items-center text-center p-8 bg-gray-50 rounded-2xl border border-gray-100">
              <div className="w-14 h-14 rounded-2xl bg-orange-100 text-orange-600 flex items-center justify-center mb-4">
                <Mail className="w-7 h-7" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Email Us</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                hello@shiptracknigeria.com
                <br />
                sales@shiptracknigeria.com
                <br />
                support@shiptracknigeria.com
              </p>
            </div>

            <div className="flex flex-col items-center text-center p-8 bg-gray-50 rounded-2xl border border-gray-100">
              <div className="w-14 h-14 rounded-2xl bg-green-100 text-green-600 flex items-center justify-center mb-4">
                <Phone className="w-7 h-7" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Call Us</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                +234 (0) 812 345 6789
                <br />
                +234 (0) 901 234 5678
                <br />
                Mon - Sat, 8am - 6pm WAT
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl -translate-y-1/2" />
          <div className="absolute bottom-0 right-10 w-80 h-80 bg-orange-500/10 rounded-full blur-3xl translate-y-1/3" />
        </div>

        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Join {PLATFORM_STATS.registeredCompanies}+ Logistics Companies Already Using ShipTrack
            </h2>
            <p className="text-blue-100 text-lg mb-8 max-w-xl mx-auto">
              Start tracking smarter today. Set up in under 10 minutes, no technical skills required.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/login"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-blue-700 font-semibold rounded-xl hover:bg-blue-50 transition-colors shadow-lg"
              >
                Get Started Free
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/pricing"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-blue-500/30 text-white font-semibold rounded-xl hover:bg-blue-500/40 transition-colors border border-white/20"
              >
                View Pricing
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
