"use client";

import React from "react";
import { motion } from "framer-motion";
import { FileSearch } from "lucide-react";
///////////////////////////////////////////////////////////////

interface EmptyStateProps {
  heading: string;
  message: string;
}

///////////////////////////////////////////////////////////////

const EmptyState: React.FC<EmptyStateProps> = ({ heading, message }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center justify-center py-12"
    >
      <FileSearch className="w-16 h-16 text-base-content/30 mb-4" />
      <h3 className="text-xl font-medium mb-2">{heading}</h3>
      <p className="text-base-content/60 text-center max-w-md">{message}</p>
    </motion.div>
  );
};

export default EmptyState;
