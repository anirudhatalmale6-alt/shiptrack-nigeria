import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function PublicLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      {/* Main content area — pt-16 offsets the fixed navbar */}
      <main className="flex-1 pt-16 lg:pt-18">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}
