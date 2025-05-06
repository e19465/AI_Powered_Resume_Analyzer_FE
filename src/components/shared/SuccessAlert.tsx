"use client";

import { AnimatePresence } from "framer-motion";
import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";
///////////////////////////////////////////////////////////////

const SuccessAlert = ({
  showSuccess,
  message,
}: {
  showSuccess: boolean;
  message: string;
}) => {
  return (
    <AnimatePresence>
      {showSuccess && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="alert alert-success mb-4"
        >
          <CheckCircle className="w-5 h-5" />
          <span>{message}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SuccessAlert;
