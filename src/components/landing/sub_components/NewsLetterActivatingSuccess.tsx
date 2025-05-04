"use client";

import { motion } from "framer-motion";
import { Send } from "lucide-react";
///////////////////////////////////////////////////////////////////////

const NewsLetterActivatingSuccess = () => {
  const title = "Successfully Subscribed!";
  const message =
    "Thank you for subscribing! You'll now receive the latest updates and tips about resume optimization directly to your inbox.";
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: false }}
      className="bg-success/10 p-8 rounded-lg border border-success/20"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
        className="w-16 h-16 bg-success/20 rounded-full flex items-center justify-center mx-auto mb-4"
      >
        <Send className="w-8 h-8 text-success" />
      </motion.div>
      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-2xl font-bold text-success mb-2"
      >
        {title}
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="text-base-content/70"
      >
        {message}
      </motion.p>
    </motion.div>
  );
};

export default NewsLetterActivatingSuccess;
