"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  LogOut,
  LogIn,
  // User,
  // Settings,
  UserPlus,
  Power,
} from "lucide-react";
import { ProgressLink } from "../nprogress/NProgressHandler";
import {
  AUTH_PAGE_URLS,
  COMMON_PAGE_URLS,
  DASHBOARD_PAGE_URLS,
} from "@/constants/pageUrls";
import { SHARED_IMAGE_LINKS } from "@/constants/imageLinks";
import MobileMenu from "./MobileMenu";
import Modal from "./Modal";
import { useState } from "react";
import ThemeChange from "./ThemeChange";
import { usePathname } from "next/navigation";
///////////////////////////////////////////////////////////////

// Signed in links
const signedInLinks = [
  {
    name: "Dashboard",
    path: DASHBOARD_PAGE_URLS.DASHBOARD,
    icon: <LayoutDashboard className="w-5 h-5" />,
  },
  // {
  //   name: "Profile",
  //   path: DASHBOARD_PAGE_URLS.profile,
  //   icon: <User className="w-5 h-5" />,
  // },
  // {
  //   name: "Settings",
  //   path: DASHBOARD_PAGE_URLS.settings,
  //   icon: <Settings className="w-5 h-5" />,
  // },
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

const Navbar = () => {
  const isSignedIn = true; // Dummy authentication state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const pathname = usePathname();
  const isInDashboard = pathname === DASHBOARD_PAGE_URLS.DASHBOARD;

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
              href={COMMON_PAGE_URLS.HOME}
              className="flex items-center gap-4 hover:opacity-90"
            >
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="p-1 bg-gradient-to-br from-primary to-secondary rounded-xl shadow-lg"
              >
                <Image
                  src={SHARED_IMAGE_LINKS.LOGO}
                  alt="Resume Analyzer Logo"
                  width={48}
                  height={48}
                  className="rounded-lg hidden sm:block"
                />
                <Image
                  src={SHARED_IMAGE_LINKS.LOGO}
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
        <div className="hidden md:flex items-center justify-center gap-6">
          {isSignedIn ? (
            <>
              {/* Theme Change Button */}
              <ThemeChange />

              {/* Signed in links */}
              {signedInLinks
                .filter(
                  (link) =>
                    !(
                      isInDashboard &&
                      link.path === DASHBOARD_PAGE_URLS.DASHBOARD
                    )
                )
                .map(({ name, path, icon }) => (
                  <ProgressLink
                    key={path}
                    href={path}
                    className="flex items-center gap-2 text-base-content hover:scale-105 transition-transform duration-200"
                  >
                    {icon}
                    <span>{name}</span>
                  </ProgressLink>
                ))}

              {/* Logout Button */}
              <button
                className="flex items-center gap-2 text-primary hover:scale-105 transition-transform duration-200 cursor-pointer"
                onClick={() => setIsModalOpen(true)}
              >
                <LogOut className="w-5 h-5" />
                <span>Logout</span>
              </button>
            </>
          ) : (
            <>
              {/* Theme Change Button */}
              <ThemeChange />
              {/* Not signed in links */}
              {notSignedInLinks.map(({ name, path, icon }) => (
                <ProgressLink
                  key={path}
                  href={path}
                  className="flex items-center gap-2 text-base-content hover:scale-105 transition-transform duration-200"
                >
                  {icon}
                  <span>{name}</span>
                </ProgressLink>
              ))}
            </>
          )}
        </div>

        {/* Mobile Menu */}
        <MobileMenu />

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
      </div>
    </nav>
  );
};

export default Navbar;
