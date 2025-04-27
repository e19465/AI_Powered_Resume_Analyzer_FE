"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";
///////////////////////////////////////////////////////////////

interface CollapsibleSectionProps {
  title: string;
  children: React.ReactNode;
  isOpen?: boolean;
}
///////////////////////////////////////////////////////////////

const CollapsibleSection: React.FC<CollapsibleSectionProps> = ({
  title,
  children,
  isOpen = false,
}) => {
  const [open, setOpen] = useState(isOpen);

  return (
    <div className="collapse collapse-arrow shadow-md rounded-xl hover:shadow-lg transition-shadow duration-300">
      <button
        className="w-full px-6 py-4 flex items-center justify-between bg-primary/10 hover:bg-base-200 transition-all duration-200 rounded-t-xl"
        onClick={() => setOpen(!open)}
      >
        <span className="text-lg font-semibold text-base-content">{title}</span>
        {open ? (
          <ChevronUp className="w-5 h-5 text-primary" />
        ) : (
          <ChevronDown className="w-5 h-5 text-primary" />
        )}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="px-6 py-4 bg-base-100/50 border-t border-base-200"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CollapsibleSection;
