"use client";

import { AnimatePresence, motion } from "framer-motion";
import { XCircle } from "lucide-react";
import { ProgressLink } from "../nprogress/NProgressHandler";
///////////////////////////////////////////////////////////////

interface ErrorOccuredProps {
  title: string;
  message: string;
  linkText: string;
  linkHref: string;
}
///////////////////////////////////////////////////////////////

const ErrorOccured = ({
  title,
  message,
  linkText,
  linkHref,
}: ErrorOccuredProps) => {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key="error"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.8 }}
        className="flex flex-col items-center space-y-6"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{
            type: "spring",
            stiffness: 260,
            damping: 20,
          }}
        >
          <XCircle className="w-24 h-24 text-red-500" />
        </motion.div>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-red-600 text-2xl font-bold"
        >
          {title}
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-gray-600 max-w-md"
        >
          {message}
        </motion.p>

        {linkHref && linkText && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <ProgressLink
              href={linkHref}
              className="inline-flex items-center px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors duration-200 font-medium"
            >
              {linkText}
            </ProgressLink>
          </motion.div>
        )}
      </motion.div>
    </AnimatePresence>
  );
};

export default ErrorOccured;
