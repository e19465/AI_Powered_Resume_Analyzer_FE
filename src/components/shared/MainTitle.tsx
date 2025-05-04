"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ProgressLink } from "../nprogress/NProgressHandler";

const MainTitle = () => {
  const title =
    "Stay connected with us, we introduce more features and tools soon";
  const [isVisible, setIsVisible] = useState(true);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className="alert alert-info w-full px-8 py-1 flex items-center justify-between rounded-none"
        >
          <div className="flex-1 flex items-start justify-start gap-4">
            <span className="font-medium">{title}</span>
            <ProgressLink
              href="/#newsletter-section"
              className="underline text-base-100 font-semibold"
            >
              Subscribe to NewsLetter
            </ProgressLink>
          </div>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsVisible(false)}
            className="btn btn-ghost btn-sm"
            aria-label="Close announcement"
          >
            <X size={20} />
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MainTitle;
