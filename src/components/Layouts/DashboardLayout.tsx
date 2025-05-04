"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import DashboardSidebar from "../dashboard/DashboardSidebar";
import DashboardNavbar from "../dashboard/DashboardNavbar";
import Footer from "../shared/Footer";
import PromoBanner from "../shared/PromoBanner";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className="h-screen bg-base-100 flex flex-col overflow-hidden">
      {/* Overlay */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-40 md:hidden"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Promo Banner */}
      <PromoBanner />

      {/* Dashboard Navbar */}
      <DashboardNavbar onMenuClick={toggleSidebar} />

      <div className="flex h-[calc(100vh-4rem)]">
        {/* Sidebar */}
        <div className="hidden md:block w-64">
          <DashboardSidebar isOpen={true} onClose={() => {}} />
        </div>

        {/* Mobile Sidebar */}
        <div className="md:hidden">
          <DashboardSidebar
            isOpen={isSidebarOpen}
            onClose={() => setIsSidebarOpen(false)}
          />
        </div>

        {/* Main Content */}
        <main className="flex-1 flex flex-col overflow-y-auto overflow-x-hidden">
          <div className="w-full flex-1 relative">{children}</div>
          <Footer />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
