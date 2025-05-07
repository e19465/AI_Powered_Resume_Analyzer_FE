"use client";

import { motion } from "framer-motion";
import { CheckCircle2, BellOff } from "lucide-react";
import { useState } from "react";
import CustomButton from "@/components/shared/CustomButton";
import { useResponseHandler } from "@/hooks/useResponseHandler";
import newsLetterService from "@/services/NewsLetterService";
///////////////////////////////////////////////////////////////////////

interface NewsLetterAlreadySubscriberProps {
  setIsAlreadySubcriber: (isAlreadySubcriber: boolean) => void;
  isUnsubscribing: boolean;
  handleUnsubscribe: () => void;
}

const title = "You're Already Subscribed!";
const message =
  "Thank you for being a valued subscriber! You're already receiving our latest updates and tips about resume optimization.";

///////////////////////////////////////////////////////////////

const NewsLetterAlreadySubscriber = ({
  setIsAlreadySubcriber,
  isUnsubscribing,
  handleUnsubscribe,
}: NewsLetterAlreadySubscriberProps) => {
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
        className="text-base-content/70 mb-6"
      >
        {message}
      </motion.p>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="flex justify-center"
      >
        <CustomButton
          onClick={handleUnsubscribe}
          icon={<BellOff className="w-5 h-5" />}
          text="Unsubscribe"
          isLoading={isUnsubscribing}
          loadingText="Unsubscribing..."
          className="btn-outline btn-error"
        />
      </motion.div>
    </motion.div>
  );
};

export default NewsLetterAlreadySubscriber;
