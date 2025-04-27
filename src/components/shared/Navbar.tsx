"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { LayoutDashboard, LogOut, LogIn, Menu, X } from "lucide-react";
import { ProgressLink } from "../nprogress/NProgressHandler";
import {
  AuthPageUrls,
  CommonPageUrls,
  DashboardPageUrls,
} from "@/constants/pageUrls";
import { SharedImageLinks } from "@/constants/imageLinks";
import { useState, useRef, useEffect } from "react";
import MobileMenu from "./MobileMenu";

const Navbar = () => {
  const isSignedIn = true; // Dummy authentication state
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="navbar w-full h-auto bg-base-100 shadow-lg fixed top-0 left-0 right-0 z-50">
      <div className="container flex items-center justify-between mx-auto px-4">
        <div className="flex-1">
          <motion.div
            className="flex items-center space-x-4"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <ProgressLink
              href={CommonPageUrls.Home}
              className="flex items-center gap-4 hover:opacity-90"
            >
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="p-1 bg-gradient-to-br from-primary to-secondary rounded-xl shadow-lg"
              >
                <Image
                  src={SharedImageLinks.Logo}
                  alt="Resume Analyzer Logo"
                  width={48}
                  height={48}
                  className="rounded-lg hidden sm:block"
                />
                <Image
                  src={SharedImageLinks.Logo}
                  alt="Resume Analyzer Logo"
                  width={36}
                  height={36}
                  className="rounded-lg sm:hidden"
                />
              </motion.div>
              <div className="flex-col hidden sm:flex">
                <motion.h1
                  className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                >
                  Resume Analyzer
                </motion.h1>
                <motion.p
                  className="text-[8px] sm:text-[10px] text-base-content/80 font-medium"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                >
                  AI-Powered Resume Analysis & Optimization
                </motion.p>
              </div>
            </ProgressLink>
          </motion.div>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-4">
          {isSignedIn ? (
            <>
              <ProgressLink
                href={DashboardPageUrls.dashboard}
                className="btn gap-2 normal-case bg-gradient-to-r from-info/50 to-info/30 hover:from-info/30 hover:to-info/50 text-base-content font-semibold shadow-lg hover:shadow-xl transition-all duration-300 border border-info/20 hover:border-info/30 rounded-lg px-6"
              >
                <LayoutDashboard className="w-5 h-5" />
                <span>Dashboard</span>
              </ProgressLink>
              <button className="btn gap-2 normal-case bg-gradient-to-r from-base-200 to-base-300 hover:from-base-300 hover:to-base-200 text-base-content font-semibold shadow-lg hover:shadow-xl transition-all duration-300 border border-base-300 hover:border-base-200 rounded-lg px-6">
                <LogOut className="w-5 h-5" />
                Logout
              </button>
            </>
          ) : (
            <ProgressLink
              href={AuthPageUrls.signIn}
              className="btn gap-2 normal-case bg-gradient-to-r from-accent to-accent-focus hover:from-accent-focus hover:to-accent text-accent-content font-semibold shadow-lg hover:shadow-xl transition-all duration-300 border border-accent/20 hover:border-accent-focus/20 rounded-lg px-6"
            >
              <LogIn className="w-5 h-5" />
              Sign In
            </ProgressLink>
          )}
        </div>

        {/* Mobile Hamburger Menu */}
        <MobileMenu />
      </div>
    </nav>
  );
};

export default Navbar;
