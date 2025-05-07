"use client";

import React, { useState } from "react";
import { Menu, Power } from "lucide-react";
import { motion } from "framer-motion";
import NavbarLayout from "../Layouts/NavbarLayout";
import LogoWithText from "../shared/LogoWithText";
import ThemeChange from "../shared/ThemeChange";
import LogOutButton from "../shared/LogOutButton";
import Modal from "../shared/Modal";
import authService from "@/services/AuthService";
import { useResponseHandler } from "@/hooks/useResponseHandler";
import { COMMON_PAGE_URLS } from "@/constants/pageUrls";
import { useRouter } from "next/navigation";
import { deleteAuthCookie } from "@/utils/cookieStorage";
import { clearLocalStorage } from "@/utils/localStorage";
import { clearSessionStorage } from "@/utils/sessionStorage";
import MobileLogoutButton from "../shared/MobileLogoutButton";
///////////////////////////////////////////////////////////////

interface DashboardNavbarProps {
  onMenuClick: () => void;
}

///////////////////////////////////////////////////////////////

const DashboardNavbar: React.FC<DashboardNavbarProps> = ({ onMenuClick }) => {
  const router = useRouter();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const { handleError, handleSuccess } = useResponseHandler();

  const handleLogout = async () => {
    try {
      setIsLoggingOut(true);
      const response = await authService.logout();
      handleSuccess(response, "Logged out successfully");
      deleteAuthCookie();
      clearLocalStorage();
      clearSessionStorage();
      setIsModalOpen(false);
      router.push(COMMON_PAGE_URLS.HOME);
    } catch (error: any) {
      handleError(error.response.data, "Logout failed");
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <>
      <NavbarLayout>
        {/* Left side - Logo */}
        <LogoWithText />

        {/* Right side */}
        <div className="flex items-center gap-4">
          <ThemeChange />
          <div className="hidden md:block">
            <LogOutButton onClick={() => setIsModalOpen(true)} />
          </div>
          <div className="md:hidden">
            <MobileLogoutButton onClick={() => setIsModalOpen(true)} />
          </div>
          <NavbarMenuButton onMenuClick={onMenuClick} />
        </div>
      </NavbarLayout>
      {isModalOpen && (
        <Modal
          dialogQuestion="Are you sure you want to logout?"
          handleClose={() => setIsModalOpen(false)}
          isModelOpen={isModalOpen}
          isLoading={isLoggingOut}
          Icon={Power}
          loadingText="Logging out..."
          notLoadingText="Logout"
          handleAccept={handleLogout}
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
      <Menu className="w-6 h-6 text-primary" />
    </motion.button>
  );
};
