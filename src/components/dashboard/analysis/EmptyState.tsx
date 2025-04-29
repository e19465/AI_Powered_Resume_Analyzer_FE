"use client";

import React from "react";
import { motion } from "framer-motion";
import { FileSearch } from "lucide-react";

const EmptyState: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center justify-center py-12"
    >
      <FileSearch className="w-16 h-16 text-base-content/30 mb-4" />
      <h3 className="text-xl font-medium mb-2">No Analysis Results Found</h3>
      <p className="text-base-content/60 text-center max-w-md">
        It seems there are no analysis results available for this job
        description. You can try running a new analysis or check back later.
      </p>
    </motion.div>
  );
};

export default EmptyState;
