"use client";

import { LayoutDashboard, Power, ChevronDown, FileText } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

import { ProgressLink } from "../nprogress/NProgressHandler";
import {
  AUTH_PAGE_URLS,
  COMMON_PAGE_URLS,
  DASHBOARD_PAGE_URLS,
  TOOL_PAGE_URLS,
} from "@/constants/pageUrls";

import MobileMenu from "./MobileMenu";
import Modal from "./Modal";
import ThemeChange from "./ThemeChange";
import LogoWithText from "./LogoWithText";
import LogOutButton from "./LogOutButton";
import NavbarLayout from "../Layouts/NavbarLayout";
import authService from "@/services/AuthService";
import { useResponseHandler } from "@/hooks/useResponseHandler";
import { clearLocalStorage, isUserLoggedIn } from "@/utils/localStorage";
import { deleteAuthCookie } from "@/utils/cookieStorage";
import { clearSessionStorage } from "@/utils/sessionStorage";
///////////////////////////////////////////////////////////////

const signedInLinks = [
  {
    name: "Dashboard",
    path: DASHBOARD_PAGE_URLS.DASHBOARD,
    icon: <LayoutDashboard className="size-4 lg:size-5" />,
  },
];

const notSignedInLinks = [
  {
    name: "Sign in",
    path: AUTH_PAGE_URLS.SIGN_IN,
  },
  {
    name: "Get started",
    path: AUTH_PAGE_URLS.SIGN_UP,
  },
];

const siteLinks = [
  { name: "About", path: COMMON_PAGE_URLS.ABOUT },
  { name: "Contact", path: COMMON_PAGE_URLS.CONTACT },
];

const idLinks = [
  { name: "Pricing", path: COMMON_PAGE_URLS.PRICING },
  { name: "Features", path: COMMON_PAGE_URLS.FEATURES },
];

const toolLinks = [
  {
    name: "Resume Analyzer",
    path: TOOL_PAGE_URLS.RESUME_ANALYZER,
    icon: <FileText className="w-4 h-4" />,
  },
];

const Navbar = () => {
  const router = useRouter();
  const pathname = usePathname();
  const [isSignedIn, setIsSignedIn] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isToolsOpen, setIsToolsOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const { handleError, handleSuccess } = useResponseHandler();
  const toolsRef = useRef<HTMLDivElement>(null);
  const isInDashboard = pathname === DASHBOARD_PAGE_URLS.DASHBOARD;

  useEffect(() => {
    setIsSignedIn(isUserLoggedIn());
  }, []);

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

  const renderProgressLinks = (
    links: Array<{ name: string; path: string; icon?: React.ReactNode }>,
    excludePath = ""
  ) =>
    links
      .filter(({ path }) => path !== excludePath)
      .map(({ name, path, icon }) => (
        <ProgressLink
          key={path}
          href={path}
          className={`flex items-center gap-1 hover:scale-105 transition-transform duration-200 text-primary text-sm lg:text-base ${
            icon
              ? ""
              : "px-3 py-1.5 rounded-md bg-primary/10 text-primary hover:bg-primary-focus"
          }`}
        >
          {icon}
          <span>{name}</span>
        </ProgressLink>
      ));

  return (
    <>
      <NavbarLayout>
        {/* Logo */}
        <div className="flex items-center">
          <LogoWithText />
        </div>

        {/* Center Navigation */}
        <div className="hidden md:flex items-center justify-center gap-3 lg:gap-6 flex-grow">
          {/* Tools Dropdown */}
          <div className="relative" ref={toolsRef}>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsToolsOpen((prev) => !prev)}
              className="flex items-center gap-1 text-primary text-sm lg:text-base cursor-pointer"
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
                        {name}
                      </ProgressLink>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Static Site Links */}
          {siteLinks.map(({ name, path }) => (
            <ProgressLink
              key={path}
              href={path}
              className={`flex items-center gap-2 hover:scale-105 transition-transform duration-200 text-primary text-sm lg:text-base relative ${
                pathname === path
                  ? 'after:content-[""] after:absolute after:bottom-[-1px] after:left-0 after:w-1/2 after:h-1 after:bg-primary after:rounded-full'
                  : ""
              }`}
            >
              {name}
            </ProgressLink>
          ))}

          {/* ID Links */}
          {idLinks.map(({ name, path }) => (
            <ProgressLink
              key={path}
              href={path}
              className="flex items-center gap-2 hover:scale-105 transition-transform duration-200 text-primary text-sm lg:text-base"
            >
              {name}
            </ProgressLink>
          ))}
        </div>

        {/* Right Navigation */}
        <div className="hidden md:flex items-center justify-center gap-2 lg:gap-4">
          <ThemeChange />

          {isSignedIn ? (
            <>
              {renderProgressLinks(
                signedInLinks,
                isInDashboard ? pathname : ""
              )}
              <LogOutButton onClick={() => setIsModalOpen(true)} />
            </>
          ) : (
            renderProgressLinks(notSignedInLinks)
          )}
        </div>

        {/* Mobile */}
        <div className="flex items-center">
          <MobileMenu />
        </div>
      </NavbarLayout>

      {/* Logout Confirmation Modal */}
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

export default Navbar;
