"use client";

import { LogIn } from "lucide-react";
import { motion } from "framer-motion";
import { DashboardPageUrls } from "@/constants/pageUrls";
import { AnimatePresence } from "framer-motion";
import { LayoutDashboard, LogOut, Menu, X } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import { ProgressLink } from "../nprogress/NProgressHandler";
import { AuthPageUrls } from "@/constants/pageUrls";
///////////////////////////////////////////////////////////////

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

  // Menu links array
  const menuLinks = [
    {
      name: "Dashboard",
      path: DashboardPageUrls.dashboard,
      icon: <LayoutDashboard className="w-5 h-5" />,
    },
  ];

  return (
    <div
      className="flex flex-row items-center justify-end gap-1 relative md:hidden"
      ref={menuRef}
    >
      {isSignedIn ? (
        <>
          {/* Logout Button (always visible) */}
          <button
            className="flex items-center justify-center p-2 rounded-lg hover:bg-base-200 transition-colors text-error"
            onClick={onItemClick}
            title="Logout"
          >
            <LogOut className="w-5 h-5" />
          </button>

          {/* Hamburger/X Menu Button */}
          <button
            className="flex items-center justify-center p-2 rounded-lg hover:bg-base-200 transition-colors"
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
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.2 }}
                className="absolute top-full right-0 mt-2 w-48 bg-base-100 rounded-lg shadow-lg z-50 border border-base-300"
              >
                {menuLinks.map(({ name, path, icon }, index) => (
                  <ProgressLink
                    key={index}
                    href={path}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-base-200 transition-colors"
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
        // Sign In Button
        <ProgressLink
          href={AuthPageUrls.signIn}
          className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-base-200 transition-colors"
          onClick={onItemClick}
        >
          <LogIn className="w-5 h-5" />
          <span>Sign In</span>
        </ProgressLink>
      )}
    </div>
  );
};

export default MobileMenu;
