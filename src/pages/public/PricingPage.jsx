import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, X, ChevronDown, Sparkles, Zap, Building2, ArrowRight, HelpCircle } from 'lucide-react';
import { PRICING_PLANS, formatNaira } from '@/data/trackingData';

const PLAN_ICONS = {
  starter: Zap,
  business: Sparkles,
  enterprise: Building2,
};

const COMPARISON_FEATURES = [
  { name: 'Monthly shipments', starter: '500', business: '5,000', enterprise: 'Unlimited' },
  { name: 'User accounts', starter: '1', business: '10', enterprise: 'Unlimited' },
  { name: 'Branded tracking page', starter: false, business: true, enterprise: true },
  { name: 'White-label solution', starter: false, business: false, enterprise: true },
  { name: 'SMS notifications', starter: true, business: true, enterprise: true },
  { name: 'Email notifications', starter: false, business: true, enterprise: true },
  { name: 'WhatsApp notifications', starter: false, business: false, enterprise: true },
  { name: 'API access', starter: false, business: true, enterprise: true },
  { name: 'Barcode scanning', starter: false, business: true, enterprise: true },
  { name: 'QR code scanning', starter: false, business: false, enterprise: true },
  { name: 'Advanced analytics', starter: false, business: true, enterprise: true },
  { name: 'Custom reports & BI', starter: false, business: false, enterprise: true },
  { name: 'Multi-branch management', starter: false, business: false, enterprise: true },
  { name: 'Integration support', starter: false, business: false, enterprise: true },
  { name: 'Email support', starter: true, business: true, enterprise: true },
  { name: 'Priority support', starter: false, business: true, enterprise: true },
  { name: '24/7 dedicated support', starter: false, business: false, enterprise: true },
];

const FAQ_ITEMS = [
  {
    question: 'Can I change plans later?',
    answer:
      'Absolutely! You can upgrade or downgrade your plan at any time. When upgrading, you\'ll be prorated for the remainder of your billing cycle. When downgrading, the change takes effect at the start of your next billing period.',
  },
  {
    question: 'Is there a free trial?',
    answer:
      'Yes! We offer a 14-day free trial on all plans with no credit card required. You\'ll have access to all features of your chosen plan during the trial period. At the end of the trial, you can subscribe or your account will be paused.',
  },
  {
    question: 'What payment methods do you accept?',
    answer:
      'We accept bank transfers, debit/credit cards (Visa, Mastercard, Verve), and mobile money payments through Paystack and Flutterwave. For Enterprise plans, we also support invoicing with NET-30 payment terms.',
  },
  {
    question: 'Do you offer custom plans?',
    answer:
      'Yes, for businesses with specific requirements that don\'t fit our standard plans, we offer custom packages. Contact our sales team to discuss your needs, and we\'ll create a tailored solution with the exact features and capacity you require.',
  },
  {
    question: 'What happens if I exceed my shipment limit?',
    answer:
      'We won\'t cut you off mid-month. If you approach your limit, we\'ll notify you and offer the option to upgrade. If you occasionally exceed your limit, we\'ll charge a small per-shipment overage fee (₦50 for Starter, ₦35 for Business). For consistent overages, we recommend upgrading to the next plan for better value.',
  },
];

function FAQItem({ item, isOpen, onToggle }) {
  return (
    <div className="border-b border-gray-200 last:border-0">
      <button
        onClick={onToggle}
        className="flex items-center justify-between w-full py-5 px-1 text-left cursor-pointer hover:text-blue-600 transition-colors"
      >
        <span className="text-lg font-medium text-gray-900 pr-4">{item.question}</span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="shrink-0"
        >
          <ChevronDown className="w-5 h-5 text-gray-500" />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <p className="pb-5 px-1 text-gray-600 leading-relaxed">{item.answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function PricingPage() {
  const [isAnnual, setIsAnnual] = useState(false);
  const [openFAQ, setOpenFAQ] = useState(null);

  function getPrice(plan) {
    const monthly = plan.price;
    if (isAnnual) {
      return Math.round(monthly * 12 * 0.8);
    }
    return monthly;
  }

  function getDisplayPrice(plan) {
    const price = getPrice(plan);
    if (price >= 1000000) {
      return `₦${(price / 1000000).toFixed(1)}M`;
    }
    return `₦${price.toLocaleString()}`;
  }

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-gray-50 via-blue-50/40 to-orange-50/30 pt-16 pb-20">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-200/20 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-64 h-64 bg-orange-200/20 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-sm font-medium mb-6">
              <Sparkles className="w-3.5 h-3.5" />
              14-day free trial on all plans
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 tracking-tight mb-6">
              Simple, Transparent{' '}
              <span className="bg-gradient-to-r from-blue-600 to-blue-500 bg-clip-text text-transparent">
                Pricing
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto mb-10">
              Choose the plan that fits your logistics operation. No hidden fees, no surprises.
              Scale up as your business grows.
            </p>
          </motion.div>

          {/* Toggle */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="inline-flex items-center gap-4 bg-white rounded-full p-1.5 shadow-md border border-gray-100"
          >
            <button
              onClick={() => setIsAnnual(false)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all cursor-pointer ${
                !isAnnual
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setIsAnnual(true)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all cursor-pointer ${
                isAnnual
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Annual
              <span className="ml-1.5 text-xs font-bold text-orange-500">-20%</span>
            </button>
          </motion.div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="relative -mt-4 pb-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {PRICING_PLANS.map((plan, index) => {
              const Icon = PLAN_ICONS[plan.id] || Zap;
              const isPopular = plan.popular;

              return (
                <motion.div
                  key={plan.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 * index + 0.2 }}
                  className={`relative flex flex-col rounded-2xl p-8 transition-shadow duration-300 ${
                    isPopular
                      ? 'bg-white border-2 border-blue-600 shadow-xl shadow-blue-100/50 ring-1 ring-blue-600/10 scale-[1.02] md:scale-105 z-10'
                      : 'bg-white border border-gray-200 shadow-lg hover:shadow-xl'
                  }`}
                >
                  {isPopular && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                      <span className="inline-flex items-center gap-1 px-4 py-1.5 rounded-full bg-gradient-to-r from-blue-600 to-blue-500 text-white text-xs font-bold uppercase tracking-wider shadow-md">
                        <Sparkles className="w-3 h-3" />
                        Most Popular
                      </span>
                    </div>
                  )}

                  <div className="mb-6">
                    <div
                      className={`inline-flex items-center justify-center w-12 h-12 rounded-xl mb-4 ${
                        isPopular
                          ? 'bg-blue-100 text-blue-600'
                          : plan.id === 'enterprise'
                          ? 'bg-orange-100 text-orange-600'
                          : 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">{plan.name}</h3>
                    <p className="text-sm text-gray-500 mt-1">{plan.description}</p>
                  </div>

                  <div className="mb-6">
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl lg:text-5xl font-extrabold text-gray-900">
                        {getDisplayPrice(plan)}
                      </span>
                      <span className="text-gray-500 text-sm font-medium">
                        /{isAnnual ? 'year' : 'month'}
                      </span>
                    </div>
                    {isAnnual && (
                      <p className="text-sm text-green-600 font-medium mt-1">
                        Save {formatNaira(plan.price * 12 * 0.2)}/year
                      </p>
                    )}
                  </div>

                  <ul className="space-y-3 mb-8 flex-1">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <Check
                          className={`w-5 h-5 shrink-0 mt-0.5 ${
                            isPopular ? 'text-blue-600' : 'text-green-500'
                          }`}
                        />
                        <span className="text-sm text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    to={plan.id === 'enterprise' ? '/about#contact' : '/login'}
                    className={`block w-full text-center py-3.5 px-6 rounded-xl font-semibold text-sm transition-all duration-200 ${
                      isPopular
                        ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-md shadow-blue-200/50 hover:shadow-lg'
                        : plan.id === 'enterprise'
                        ? 'bg-gray-900 text-white hover:bg-gray-800 shadow-md hover:shadow-lg'
                        : 'bg-gray-100 text-gray-900 hover:bg-gray-200 border border-gray-200'
                    }`}
                  >
                    {plan.id === 'enterprise' ? 'Contact Sales' : 'Get Started'}
                    <ArrowRight className="w-4 h-4 inline-block ml-1.5" />
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Feature Comparison Table */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Compare Plan Features
            </h2>
            <p className="text-gray-600 text-lg max-w-xl mx-auto">
              See exactly what you get with each plan. Every feature designed for Nigerian logistics.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden"
          >
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px]">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-5 px-6 text-sm font-semibold text-gray-500 uppercase tracking-wider w-2/5">
                      Feature
                    </th>
                    {PRICING_PLANS.map((plan) => (
                      <th
                        key={plan.id}
                        className={`text-center py-5 px-4 text-sm font-bold uppercase tracking-wider w-1/5 ${
                          plan.popular ? 'text-blue-600 bg-blue-50/50' : 'text-gray-700'
                        }`}
                      >
                        {plan.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON_FEATURES.map((feature, idx) => (
                    <tr
                      key={feature.name}
                      className={`border-b border-gray-100 last:border-0 ${
                        idx % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'
                      }`}
                    >
                      <td className="py-4 px-6 text-sm text-gray-700 font-medium">
                        {feature.name}
                      </td>
                      {['starter', 'business', 'enterprise'].map((planId) => {
                        const value = feature[planId];
                        const plan = PRICING_PLANS.find((p) => p.id === planId);
                        return (
                          <td
                            key={planId}
                            className={`text-center py-4 px-4 ${
                              plan?.popular ? 'bg-blue-50/30' : ''
                            }`}
                          >
                            {typeof value === 'boolean' ? (
                              value ? (
                                <Check className="w-5 h-5 text-green-500 mx-auto" />
                              ) : (
                                <X className="w-5 h-5 text-gray-300 mx-auto" />
                              )
                            ) : (
                              <span className="text-sm font-semibold text-gray-900">{value}</span>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-orange-100 text-orange-600 mb-5">
              <HelpCircle className="w-7 h-7" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-gray-600 text-lg">
              Everything you need to know about our pricing and plans.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-white rounded-2xl border border-gray-200 shadow-sm px-6 sm:px-8"
          >
            {FAQ_ITEMS.map((item, index) => (
              <FAQItem
                key={index}
                item={item}
                isOpen={openFAQ === index}
                onToggle={() => setOpenFAQ(openFAQ === index ? null : index)}
              />
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-orange-500/10 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4" />
        </div>

        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Need a Custom Solution?
            </h2>
            <p className="text-blue-100 text-lg mb-8 max-w-xl mx-auto">
              Our sales team will work with you to build a package that perfectly fits your
              logistics operation, no matter the size.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/about#contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-blue-700 font-semibold rounded-xl hover:bg-blue-50 transition-colors shadow-lg"
              >
                Contact Sales
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/login"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-blue-500/30 text-white font-semibold rounded-xl hover:bg-blue-500/40 transition-colors border border-white/20"
              >
                Start Free Trial
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
