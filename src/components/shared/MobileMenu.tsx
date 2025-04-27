"use client";

import {
  LogIn,
  // User,
  // Settings,
  UserPlus,
} from "lucide-react";
import { motion } from "framer-motion";
import { DASHBOARD_PAGE_URLS, AUTH_PAGE_URLS } from "@/constants/pageUrls";
import { AnimatePresence } from "framer-motion";
import { LayoutDashboard, LogOut, Menu, X } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import { ProgressLink } from "../nprogress/NProgressHandler";
import ThemeChange from "./ThemeChange";

// Signed in links
const signedInLinks = [
  {
    name: "Dashboard",
    path: DASHBOARD_PAGE_URLS.DASHBOARD,
    icon: <LayoutDashboard className="w-5 h-5" />,
  },
  //   {
  //     name: "Profile",
  //     path: DASHBOARD_PAGE_URLS.profile,
  //     icon: <User className="w-5 h-5" />,
  //   },
  //   {
  //     name: "Settings",
  //     path: DASHBOARD_PAGE_URLS.settings,
  //     icon: <Settings className="w-5 h-5" />,
  //   },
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
  const isSignedIn = true;
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const onItemClick = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div
      className="flex flex-row items-center justify-end gap-1 relative md:hidden"
      ref={menuRef}
    >
      {isSignedIn ? (
        <>
          {/* Theme Change Button (always visible) */}
          <ThemeChange />

          {/* Logout Button (always visible) */}
          <button
            className="flex items-center justify-center p-2 text-primary hover:scale-110 transition-transform duration-200"
            onClick={onItemClick}
            title="Logout"
          >
            <LogOut className="w-5 h-5" />
          </button>

          {/* Hamburger/X Menu Button */}
          <button
            className="flex items-center justify-center p-2 hover:scale-110 transition-transform duration-200"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            title={isMenuOpen ? "Close Menu" : "Open Menu"}
          >
            {isMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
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
                {signedInLinks.map(({ name, path, icon }) => (
                  <ProgressLink
                    key={path}
                    href={path}
                    className="flex items-center gap-2 px-4 py-2 hover:scale-105 transition-transform duration-200"
                    onClick={() => {
                      setIsMenuOpen(false);
                      onItemClick();
                    }}
                  >
                    {icon}
                    <span>{name}</span>
                  </ProgressLink>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </>
      ) : (
        <>
          {notSignedInLinks.map(({ name, path, icon }) => (
            <ProgressLink
              key={path}
              href={path}
              className="flex items-center gap-2 px-4 py-2 hover:scale-105 transition-transform duration-200"
              onClick={onItemClick}
            >
              {icon}
              <span>{name}</span>
            </ProgressLink>
          ))}
        </>
      )}
    </div>
  );
};

export default MobileMenu;
