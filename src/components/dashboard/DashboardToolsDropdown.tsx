"use client";

import { AUTH_PAGE_URLS, TOOL_PAGE_URLS } from "@/constants/pageUrls";
import { ChevronDown, FileText } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ProgressLink } from "../nprogress/NProgressHandler";
import { isUserLoggedIn } from "@/utils/localStorage";
///////////////////////////////////////////////////////////////

const toolLinks = [
  {
    name: "Resume Analyzer",
    path: TOOL_PAGE_URLS.RESUME_ANALYZER,
    icon: <FileText className="w-4 h-4" />,
  },
];

///////////////////////////////////////////////////////////////

const DashboardToolsDropdown = () => {
  const toolsRef = useRef<HTMLDivElement>(null);
  const [isToolsOpen, setIsToolsOpen] = useState(false);
  const [isSignedIn, setIsSignedIn] = useState(false);

  useEffect(() => {
    setIsSignedIn(isUserLoggedIn());
  }, []);

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleClickOutside = (event: MouseEvent) => {
    if (toolsRef.current && !toolsRef.current.contains(event.target as Node)) {
      setIsToolsOpen(false);
    }
  };

  return (
    <div className="w-full border-b border-base-300" ref={toolsRef}>
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => setIsToolsOpen((prev) => !prev)}
        className="w-full flex items-center justify-between gap-3 px-4 py-2 text-primary cursor-pointer border-b border-base-300"
      >
        <span className="text-lg font-medium">Tools</span>
        <ChevronDown
          className={`w-5 h-5 transition-transform duration-200 ${
            isToolsOpen ? "rotate-180" : ""
          }`}
        />
      </motion.button>

      <AnimatePresence>
        {isToolsOpen && (
          <div className="w-full">
            <div className="">
              {toolLinks.map(({ name, path, icon }, index) => (
                <ProgressLink
                  key={path}
                  href={isSignedIn ? path : AUTH_PAGE_URLS.SIGN_IN}
                  className={`flex items-center gap-2 px-4 py-2 text-sm text-primary hover:bg-base-300 transition-colors duration-200 w-full ${
                    index % 2 === 0 ? "bg-base-100" : "bg-base-200"
                  }`}
                  onClick={() => setIsToolsOpen(false)}
                >
                  {icon}
                  {name}
                </ProgressLink>
              ))}
            </div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default DashboardToolsDropdown;
