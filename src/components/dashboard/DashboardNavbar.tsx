"use client";

import React, { useState } from "react";
import { Menu, Power } from "lucide-react";
import { motion } from "framer-motion";
import NavbarLayout from "../Layouts/NavbarLayout";
import LogoWithText from "../shared/LogoWithText";
import ThemeChange from "../shared/ThemeChange";
import LogOutButton from "../shared/LogOutButton";
import Modal from "../shared/Modal";

interface DashboardNavbarProps {
  onMenuClick: () => void;
}

const DashboardNavbar: React.FC<DashboardNavbarProps> = ({ onMenuClick }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  return (
    <>
      <NavbarLayout>
        {/* Left side - Logo */}
        <LogoWithText />

        {/* Right side */}
        <div className="flex items-center gap-4">
          <ThemeChange />
          <LogOutButton onClick={() => setIsModalOpen(true)} />
          <NavbarMenuButton onMenuClick={onMenuClick} />
        </div>
      </NavbarLayout>
      {isModalOpen && (
        <Modal
          dialogQuestion="Are you sure you want to logout?"
          handleClose={() => setIsModalOpen(false)}
          isModelOpen={isModalOpen}
          isLoading={false}
          Icon={Power}
          loadingText="Logging out..."
          notLoadingText="Logout"
          handleAccept={() => {}}
        />
      )}
    </>
  );
};

export default DashboardNavbar;

const NavbarMenuButton = ({ onMenuClick }: { onMenuClick: () => void }) => {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onMenuClick}
      className="md:hidden p-2 rounded-lg hover:bg-base-200"
      aria-label="Toggle menu"
    >
      <Menu className="w-6 h-6" />
    </motion.button>
  );
};
