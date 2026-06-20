import { Link } from "react-router-dom";
import { Package, Mail, Phone, MapPin, Heart } from "lucide-react";

const productLinks = [
  { label: "Shipment Tracking", path: "/track" },
  { label: "Bulk Shipping", path: "/features/bulk" },
  { label: "API Integration", path: "/features/api" },
  { label: "Warehouse Management", path: "/features/warehouse" },
  { label: "Analytics & Reports", path: "/features/analytics" },
];

const companyLinks = [
  { label: "About Us", path: "/about" },
  { label: "Careers", path: "/careers" },
  { label: "Blog", path: "/blog" },
  { label: "Contact Us", path: "/contact" },
  { label: "Partners", path: "/partners" },
];

const legalLinks = [
  { label: "Terms of Service", path: "/terms" },
  { label: "Privacy Policy", path: "/privacy" },
  { label: "Cookie Policy", path: "/cookies" },
  { label: "SLA", path: "/sla" },
];

export default function Footer() {
  return (
    <footer className="bg-dark text-gray-300">
      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* About column */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link to="/" className="inline-flex items-center gap-2 mb-5">
              <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
                <Package className="w-5 h-5 text-white" strokeWidth={2.5} />
              </div>
              <span className="text-xl font-bold tracking-tight">
                <span className="text-white">ShipTrack</span>
                <span className="text-secondary">Nigeria</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-gray-400 mb-6 max-w-xs">
              Nigeria's modern logistics platform. Track, manage, and optimize
              your shipments across all 36 states with real-time visibility and
              reliable delivery.
            </p>
            <div className="space-y-3">
              <a
                href="mailto:hello@shiptrack.ng"
                className="flex items-center gap-3 text-sm text-gray-400 hover:text-white transition-colors group"
              >
                <Mail className="w-4 h-4 text-primary group-hover:text-secondary transition-colors" />
                hello@shiptrack.ng
              </a>
              <a
                href="tel:+2349012345678"
                className="flex items-center gap-3 text-sm text-gray-400 hover:text-white transition-colors group"
              >
                <Phone className="w-4 h-4 text-primary group-hover:text-secondary transition-colors" />
                +234 901 234 5678
              </a>
              <div className="flex items-start gap-3 text-sm text-gray-400">
                <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span>14 Admiralty Way, Lekki Phase 1, Lagos, Nigeria</span>
              </div>
            </div>
          </div>

          {/* Product column */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-5">
              Product
            </h3>
            <ul className="space-y-3">
              {productLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-gray-400 hover:text-white hover:pl-1 transition-all duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company column */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-5">
              Company
            </h3>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-gray-400 hover:text-white hover:pl-1 transition-all duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal column */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-5">
              Legal
            </h3>
            <ul className="space-y-3">
              {legalLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-gray-400 hover:text-white hover:pl-1 transition-all duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-500">
              &copy; {new Date().getFullYear()} ShipTrack Nigeria. All rights reserved.
            </p>
            <div className="flex items-center gap-2 px-3 py-1.5 bg-green-900/30 border border-green-800/40 rounded-full">
              <span className="text-xs font-medium text-green-400">
                Made with
              </span>
              <Heart className="w-3.5 h-3.5 text-green-400 fill-green-400" />
              <span className="text-xs font-medium text-green-400">
                in Nigeria
              </span>
              <span className="text-base leading-none">&#127475;&#127468;</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
