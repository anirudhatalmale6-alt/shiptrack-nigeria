import { BrowserRouter, Routes, Route } from 'react-router-dom';
import PublicLayout from './components/public/PublicLayout';
import DashboardLayout from './components/dashboard/DashboardLayout';
import AdminLayout from './components/admin/AdminLayout';
import HomePage from './pages/public/HomePage';
import TrackingPage from './pages/public/TrackingPage';
import PricingPage from './pages/public/PricingPage';
import AboutPage from './pages/public/AboutPage';
import Dashboard from './pages/dashboard/Dashboard';
import Shipments from './pages/dashboard/Shipments';
import CreateShipment from './pages/dashboard/CreateShipment';
import ShipmentDetail from './pages/dashboard/ShipmentDetail';
import Agents from './pages/dashboard/Agents';
import Reports from './pages/dashboard/Reports';
import Settings from './pages/dashboard/Settings';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminCompanies from './pages/admin/AdminCompanies';
import AdminBilling from './pages/admin/AdminBilling';
import AdminLogin from './pages/admin/AdminLogin';
import DashboardLogin from './pages/dashboard/DashboardLogin';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/track" element={<TrackingPage />} />
          <Route path="/track/:trackingNumber" element={<TrackingPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/about" element={<AboutPage />} />
        </Route>
        <Route path="/login" element={<DashboardLogin />} />
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/dashboard/shipments" element={<Shipments />} />
          <Route path="/dashboard/shipments/new" element={<CreateShipment />} />
          <Route path="/dashboard/shipments/:id" element={<ShipmentDetail />} />
          <Route path="/dashboard/agents" element={<Agents />} />
          <Route path="/dashboard/reports" element={<Reports />} />
          <Route path="/dashboard/settings" element={<Settings />} />
        </Route>
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route element={<AdminLayout />}>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/companies" element={<AdminCompanies />} />
          <Route path="/admin/billing" element={<AdminBilling />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
