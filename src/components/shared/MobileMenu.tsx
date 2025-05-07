"use client";

import {
  DollarSign,
  FileText,
  Info,
  LogIn,
  Mail,
  Sparkles,
  UserPlus,
  ChevronDown,
  Wrench,
  Power,
} from "lucide-react";
import { motion } from "framer-motion";
import {
  DASHBOARD_PAGE_URLS,
  AUTH_PAGE_URLS,
  COMMON_PAGE_URLS,
  TOOL_PAGE_URLS,
} from "@/constants/pageUrls";
import { AnimatePresence } from "framer-motion";
import { LayoutDashboard, LogOut, Menu, X } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import { ProgressLink } from "../nprogress/NProgressHandler";
import ThemeChange from "./ThemeChange";
import Modal from "./Modal";
import authService from "@/services/AuthService";
import { useResponseHandler } from "@/hooks/useResponseHandler";
import { useRouter } from "next/navigation";
import { clearLocalStorage, isUserLoggedIn } from "@/utils/localStorage";
import { clearSessionStorage } from "@/utils/sessionStorage";
import { deleteAuthCookie } from "@/utils/cookieStorage";
import MobileLogoutButton from "./MobileLogoutButton";

// Signed in links
const signedInLinks = [
  {
    name: "Dashboard",
    path: DASHBOARD_PAGE_URLS.DASHBOARD,
    icon: <LayoutDashboard className="w-5 h-5" />,
  },
];

const toolLinks = [
  {
    name: "Resume Analyzer",
    path: TOOL_PAGE_URLS.RESUME_ANALYZER,
    icon: <FileText className="w-5 h-5" />,
  },
];

const siteLinks = [
  {
    name: "About",
    path: COMMON_PAGE_URLS.ABOUT,
    icon: <Info className="w-5 h-5" />,
  },
  {
    name: "Contact",
    path: COMMON_PAGE_URLS.CONTACT,
    icon: <Mail className="w-5 h-5" />,
  },
  {
    name: "Features",
    path: COMMON_PAGE_URLS.FEATURES,
    icon: <Sparkles className="w-5 h-5" />,
  },
  {
    name: "Pricing",
    path: COMMON_PAGE_URLS.PRICING,
    icon: <DollarSign className="w-5 h-5" />,
  },
];

// Not signed in links
const notSignedInLinks = [
  {
    name: "Sign In",
    path: AUTH_PAGE_URLS.SIGN_IN,
    icon: <LogIn className="w-5 h-5" />,
  },
  {
    name: "Sign Up",
    path: AUTH_PAGE_URLS.SIGN_UP,
    icon: <UserPlus className="w-5 h-5" />,
  },
];

const MobileMenu = () => {
  const [isSignedIn, setIsSignedIn] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isToolsOpen, setIsToolsOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const toolsRef = useRef<HTMLDivElement>(null);
  const { handleError, handleSuccess } = useResponseHandler();
  const router = useRouter();

  const handleLogout = async () => {
    try {
      setIsLoggingOut(true);
      const response = await authService.logout();
      handleSuccess(response, "Logged out successfully");
      deleteAuthCookie();
      clearLocalStorage();
      clearSessionStorage();
      setIsSignedIn(false);
      setIsModalOpen(false);
      router.push(COMMON_PAGE_URLS.HOME);
    } catch (error: any) {
      handleError(error.response.data, "Logout failed");
    } finally {
      setIsLoggingOut(false);
    }
  };

  const onItemClick = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
      if (
        toolsRef.current &&
        !toolsRef.current.contains(event.target as Node)
      ) {
        setIsToolsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Set isSignedIn state
  useEffect(() => {
    setIsSignedIn(isUserLoggedIn());
  }, []);

  return (
    <div
      className="flex flex-row items-center justify-end gap-1 relative md:hidden"
      ref={menuRef}
    >
      {/* Theme Change Button (always visible) */}
      <ThemeChange />

      {/* Logout Button (visible only when signed in) */}
      {isSignedIn && (
        // <button
        //   className="flex items-center justify-center p-2 text-primary hover:scale-110 transition-transform duration-200"
        //   onClick={() => setIsModalOpen(true)}
        //   title="Logout"
        // >
        //   <LogOut className="w-5 h-5" />
        // </button>
        <MobileLogoutButton onClick={() => setIsModalOpen(true)} />
      )}

      {/* Hamburger/X Menu Button */}
      <button
        className="flex items-center justify-center p-2 hover:scale-110 transition-transform duration-200"
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        title={isMenuOpen ? "Close Menu" : "Open Menu"}
      >
        {isMenuOpen ? (
          <X className="w-5 h-5 text-primary" />
        ) : (
          <Menu className="w-5 h-5 text-primary" />
        )}
      </button>

      {/* Animated Menu Links */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: 0 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full right-0 mt-2 w-48 bg-base-100 rounded-lg shadow-lg z-50"
          >
            {/* Show signed in links only when user is signed in */}
            {isSignedIn &&
              signedInLinks.map(({ name, path, icon }) => (
                <MobileMenuLink
                  key={path}
                  name={name}
                  path={path}
                  icon={icon}
                  onClick={onItemClick}
                />
              ))}

            {/* Tools Dropdown */}
            <div className="relative" ref={toolsRef}>
              <button
                className="flex items-center justify-between w-full px-4 py-2 hover:bg-base-200 transition-colors duration-200"
                onClick={() => setIsToolsOpen(!isToolsOpen)}
              >
                <div className="flex items-center gap-2">
                  <Wrench className="w-5 h-5" />
                  <span>Tools</span>
                </div>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    isToolsOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {isToolsOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    {toolLinks.map(({ name, path, icon }) => (
                      <MobileMenuLink
                        key={path}
                        name={name}
                        path={path}
                        icon={icon}
                        onClick={onItemClick}
                        className="pl-8"
                        isTool={true}
                      />
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Show site links for all users */}
            {siteLinks.map(({ name, path, icon }) => (
              <MobileMenuLink
                key={path}
                name={name}
                path={path}
                icon={icon}
                onClick={onItemClick}
              />
            ))}

            {/* Show auth links only when not signed in */}
            {!isSignedIn &&
              notSignedInLinks.map(({ name, path, icon }) => (
                <MobileMenuLink
                  key={path}
                  name={name}
                  path={path}
                  icon={icon}
                  onClick={onItemClick}
                />
              ))}
          </motion.div>
        )}
      </AnimatePresence>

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
    </div>
  );
};

export default MobileMenu;

const MobileMenuLink = ({
  name,
  path,
  icon,
  onClick,
  className = "",
  isTool = false,
}: {
  name: string;
  path: string;
  icon: React.ReactNode;
  onClick: () => void;
  className?: string;
  isTool?: boolean;
}) => {
  const isSignedIn = false; // This should be replaced with actual auth state

  const handleClick = (e: React.MouseEvent) => {
    onClick();
    if (isTool && !isSignedIn) {
      e.preventDefault();
      window.location.href = AUTH_PAGE_URLS.SIGN_IN;
    }
  };

  return (
    <ProgressLink
      href={isTool && !isSignedIn ? AUTH_PAGE_URLS.SIGN_IN : path}
      className={`flex items-center gap-2 px-4 py-2 hover:bg-base-200 transition-colors duration-200 ${className}`}
      onClick={handleClick}
    >
      {icon}
      <span>{name}</span>
    </ProgressLink>
  );
};
