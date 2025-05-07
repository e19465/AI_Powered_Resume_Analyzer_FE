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

const ToolsDropdown = () => {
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
              {toolLinks.map(({ name, path, icon }, index) => (
                <ProgressLink
                  key={path}
                  href={isSignedIn ? path : AUTH_PAGE_URLS.SIGN_IN}
                  className={`flex items-center gap-2 px-4 py-2 text-sm text-primary hover:bg-base-200 transition-colors duration-200 ${
                    index % 2 === 0 ? "bg-base-200/50" : "bg-base-100"
                  }`}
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
  );
};

export default ToolsDropdown;
