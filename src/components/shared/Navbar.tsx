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
import { AUTH_PAGE_URLS, DASHBOARD_PAGE_URLS } from "@/constants/pageUrls";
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
    <>
      <NavbarLayout>
        <LogoWithText />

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
