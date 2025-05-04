"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
///////////////////////////////////////////////////////////////////////

const NewsLetterAlreadySubscriber = () => {
  const title = "You're Already Subscribed!";
  const message =
    "Thank you for being a valued subscriber! You're already receiving our latest updates and tips about resume optimization.";
  const contactMessage =
    "Want to update your preferences? Contact us at support@resumeanalyzer.com";
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: false }}
      className="bg-info/10 p-8 rounded-lg border border-info/20"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
        className="w-16 h-16 bg-info/20 rounded-full flex items-center justify-center mx-auto mb-4"
      >
        <CheckCircle2 className="w-8 h-8 text-info" />
      </motion.div>
      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-2xl font-bold text-info mb-2"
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
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="text-sm text-base-content/70 mt-4"
      >
        {contactMessage}
      </motion.p>
    </motion.div>
  );
};

export default NewsLetterAlreadySubscriber;
