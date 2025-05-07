"use client";

import { LayoutDashboard, Power, ChevronDown, FileText } from "lucide-react";
import { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";

import { ProgressLink } from "../nprogress/NProgressHandler";
import {
  AUTH_PAGE_URLS,
  COMMON_PAGE_URLS,
  DASHBOARD_PAGE_URLS,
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
import ToolsDropdown from "./ToolsDropdown";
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

const Navbar = () => {
  const router = useRouter();
  const pathname = usePathname();
  const [isSignedIn, setIsSignedIn] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const { handleError, handleSuccess } = useResponseHandler();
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
          <ToolsDropdown />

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
