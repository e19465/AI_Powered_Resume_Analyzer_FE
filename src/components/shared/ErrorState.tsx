"use client";

import { motion } from "framer-motion";
import { AlertCircle } from "lucide-react";
import { ProgressLink } from "../nprogress/NProgressHandler";
import { COMMON_PAGE_URLS } from "@/constants/pageUrls";
///////////////////////////////////////////////////////////////

interface ErrorStateProps {
  title?: string;
  message?: string;
  className?: string;
}

///////////////////////////////////////////////////////////////

const ErrorState: React.FC<ErrorStateProps> = ({
  title = "Something went wrong",
  message = "We're experiencing some issues on our end. Our team has been notified and we'll get back to you soon.",
  className = "",
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={`alert alert-error shadow-lg ${className}`}
    >
      <div className="flex items-center gap-4">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring" }}
        >
          <AlertCircle className="h-6 w-6" />
        </motion.div>
        <div>
          <h3 className="font-bold">{title}</h3>
          <div className="text-sm">{message}</div>
          <ProgressLink
            href={COMMON_PAGE_URLS.CONTACT}
            className="btn btn-sm btn-outline mt-2 hover:bg-base-100"
          >
            Contact Support
          </ProgressLink>
        </div>
      </div>
    </motion.div>
  );
};

export default ErrorState;
