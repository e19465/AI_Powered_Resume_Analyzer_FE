"use client";

import React from "react";
import { motion } from "framer-motion";
import { Trash2 } from "lucide-react";

interface DeleteAnalysisButtonProps {
  onClick: () => void;
}

const DeleteAnalysisButton: React.FC<DeleteAnalysisButtonProps> = ({
  onClick,
}) => {
  return (
    <motion.div
      className="flex items-center justify-end w-full mt-4"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div
        className="tooltip tooltip-top"
        data-tip="This action cannot be undone"
      >
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="btn btn-outline btn-error gap-2 bg-base-100 hover:bg-error/10 border-2 text-error hover:border-error"
          onClick={onClick}
        >
          <Trash2 className="w-4 h-4" />
          Delete Full Analysis
        </motion.button>
      </div>
    </motion.div>
  );
};

export default DeleteAnalysisButton;
