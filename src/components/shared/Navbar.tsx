"use client";

import {
  LayoutDashboard,
  LogIn,
  UserPlus,
  Power,
  ChevronDown,
  FileText,
} from "lucide-react";
import { ProgressLink } from "../nprogress/NProgressHandler";
import {
  AUTH_PAGE_URLS,
  COMMON_PAGE_URLS,
  DASHBOARD_PAGE_URLS,
  TOOL_PAGE_URLS,
} from "@/constants/pageUrls";
import MobileMenu from "./MobileMenu";
import Modal from "./Modal";
import { useState, useRef, useEffect } from "react";
import ThemeChange from "./ThemeChange";
import { usePathname } from "next/navigation";
import LogoWithText from "./LogoWithText";
import LogOutButton from "./LogOutButton";
import NavbarLayout from "../Layouts/NavbarLayout";
import { motion, AnimatePresence } from "framer-motion";
///////////////////////////////////////////////////////////////

// Signed in links
const signedInLinks = [
  {
    name: "Dashboard",
    path: DASHBOARD_PAGE_URLS.DASHBOARD,
    icon: <LayoutDashboard className="size-4 lg:size-5" />,
  },
  // {
  //   name: "Resume Analyzer",
  //   path: TOOL_PAGE_URLS.RESUME_ANALYZER,
  //   icon: <FileText className="w-5 h-5" />,
  // },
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

const siteLinks = [
  {
    name: "About",
    path: COMMON_PAGE_URLS.ABOUT,
  },
  {
    name: "Contact",
    path: COMMON_PAGE_URLS.CONTACT,
  },
  {
    name: "Pricing",
    path: COMMON_PAGE_URLS.PRICING,
  },
  {
    name: "Features",
    path: COMMON_PAGE_URLS.FEATURES,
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

const toolLinks = [
  {
    name: "Resume Analyzer",
    path: TOOL_PAGE_URLS.RESUME_ANALYZER,
    icon: <FileText className="w-4 h-4" />,
  },
];

const Navbar = () => {
  const isSignedIn = true; // Dummy authentication state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isToolsOpen, setIsToolsOpen] = useState(false);
  const pathname = usePathname();
  const isInDashboard = pathname === DASHBOARD_PAGE_URLS.DASHBOARD;
  const toolsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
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

  return (
    <>
      <NavbarLayout>
        <div className="flex items-center">
          <LogoWithText />
        </div>

        {/* Desktop Navigation 1 */}
        <div className="hidden md:flex items-center justify-center gap-3 lg:gap-6 flex-grow">
          {/* Tools Dropdown */}
          <div className="relative" ref={toolsRef}>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsToolsOpen(!isToolsOpen)}
              className="flex items-center gap-1 hover:scale-105 transition-transform duration-200 text-primary text-sm lg:text-base"
            >
              <span>Tools</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  isToolsOpen ? "rotate-180" : ""
                }`}
              />
            </motion.button>

            <AnimatePresence>
              {isToolsOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="absolute left-0 mt-2 w-48 rounded-md shadow-lg bg-base-100 ring-1 ring-black ring-opacity-5 z-50"
                >
                  <div className="py-1">
                    {toolLinks.map(({ name, path, icon }) => (
                      <ProgressLink
                        key={path}
                        href={isSignedIn ? path : AUTH_PAGE_URLS.SIGN_IN}
                        className="flex items-center gap-2 px-4 py-2 text-sm text-primary hover:bg-base-200 transition-colors duration-200"
                        onClick={() => setIsToolsOpen(false)}
                      >
                        {icon}
                        <span>{name}</span>
                      </ProgressLink>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {siteLinks.map(({ name, path }) => (
            <ProgressLink
              key={path}
              href={path}
              className="flex items-center gap-0 lg:gap-2 hover:scale-105 transition-transform duration-200 text-primary text-sm lg:text-base"
            >
              <span>{name}</span>
            </ProgressLink>
          ))}
        </div>

        {/* Desktop Navigation 2 */}
        <div className="hidden md:flex items-center justify-center gap-2 lg:gap-4">
          {isSignedIn ? (
            <>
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
                    className="flex items-center gap-1 hover:scale-105 transition-transform duration-200 text-primary text-sm lg:text-base"
                  >
                    {icon}
                    <span>{name}</span>
                  </ProgressLink>
                ))}

              {/* Logout Button */}
              <LogOutButton onClick={() => setIsModalOpen(true)} />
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
                  className="flex items-center gap-2 hover:scale-105 transition-transform duration-200 text-primary"
                >
                  <span className="hidden">{icon}</span>
                  <span>{name}</span>
                </ProgressLink>
              ))}
            </>
          )}
        </div>

        {/* Mobile Menu */}
        <div className="flex items-center">
          <MobileMenu />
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

export default Navbar;
