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
  Info,
  Mail,
  DollarSign,
  List,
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
import { useState } from "react";
import ThemeChange from "./ThemeChange";
import { usePathname } from "next/navigation";
import LogoWithText from "./LogoWithText";
import LogOutButton from "./LogOutButton";
import NavbarLayout from "../Layouts/NavbarLayout";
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
    icon: <Info className="w-5 h-5" />,
  },
  {
    name: "Contact",
    path: COMMON_PAGE_URLS.CONTACT,
    icon: <Mail className="w-5 h-5" />,
  },
  {
    name: "Pricing",
    path: COMMON_PAGE_URLS.PRICING,
    icon: <DollarSign className="w-5 h-5" />,
  },
  {
    name: "Features",
    path: COMMON_PAGE_URLS.FEATURES,
    icon: <List className="w-5 h-5" />,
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

const Navbar = () => {
  const isSignedIn = false; // Dummy authentication state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const pathname = usePathname();
  const isInDashboard = pathname === DASHBOARD_PAGE_URLS.DASHBOARD;

  return (
    <>
      <NavbarLayout>
        <div className="flex items-center">
          <LogoWithText />
        </div>

        {/* Desktop Navigation 1 */}
        <div className="hidden md:flex items-center justify-center gap-3 lg:gap-6 flex-grow">
          {siteLinks.map(({ name, path, icon }) => (
            <ProgressLink
              key={path}
              href={path}
              className="flex items-center gap-0 lg:gap-2 hover:scale-105 transition-transform duration-200 text-primary text-sm lg:text-base"
            >
              {/* {icon} */}
              <span>{name}</span>
            </ProgressLink>
          ))}
        </div>

        {/* Desktop Navigation 2 */}
        <div className="hidden md:flex items-center justify-center gap-2 lg:gap-4">
          {isSignedIn ? (
            <>
              <ThemeChange />
              {/* Theme Change Button */}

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
                  <span className="hidden lg:block">{icon}</span>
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
