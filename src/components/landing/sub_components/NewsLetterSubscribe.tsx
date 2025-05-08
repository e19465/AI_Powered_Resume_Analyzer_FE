"use client";

import CustomButton from "@/components/shared/CustomButton";
import { useResponseHandler } from "@/hooks/useResponseHandler";
import newsLetterService from "@/services/NewsLetterService";
import { motion } from "framer-motion";
import { Send } from "lucide-react";
import React, { useState } from "react";
import NewsLetterActivatingSuccess from "./NewsLetterActivatingSuccess";
import NewsLetterAlreadySubscriber from "./NewsLetterAlreadySubscriber";
///////////////////////////////////////////////////////////////////////

interface NewsLetterSubscribeProps {
  setActiveTab: (tab: "subscribe" | "unsubscribe") => void;
}

///////////////////////////////////////////////////////////////////////

const NewsLetterSubscribe = ({ setActiveTab }: NewsLetterSubscribeProps) => {
  const [email, setEmail] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isSubscribing, setIsSubscribing] = useState(false);
  const { handleError, handleSuccess } = useResponseHandler();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      setIsSubscribing(true);
      const response = await newsLetterService.subscribeToNewsLetter(email);
      setIsSuccess(true);
      setIsSubscribed(true);
      handleSuccess(response, "Subscription email has been sent successfully");

      // Set isAlreadySubcriber to false after 3 seconds
      setTimeout(() => {
        setIsSubscribed(false);
      }, 3000);
    } catch (error: any) {
      handleError(error?.response?.data, "Subscription failed");
    } finally {
      setIsSubscribing(false);
    }
  };
  return (
    <>
      {isSuccess ? (
        <NewsLetterActivatingSuccess />
      ) : isSubscribed ? (
        <NewsLetterAlreadySubscriber />
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: false }}
        >
          <motion.h2
            className="text-4xl font-bold mb-4"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
          >
            Stay Updated
          </motion.h2>
          <motion.p
            className="text-lg text-base-content/70 mb-8"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
          >
            Subscribe to our newsletter for the latest tips and updates
          </motion.p>

          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: false }}
            className="flex flex-col sm:flex-row gap-4"
            onSubmit={handleSubmit}
          >
            <motion.div
              className="flex-1"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.2 }}
            >
              <input
                type="email"
                placeholder="Enter your email"
                className="input input-bordered w-full"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </motion.div>
            <CustomButton
              onClick={handleSubmit}
              text="Subscribe"
              className="btn-accent gap-2 text-accent-content"
              isLoading={isSubscribing}
              loadingText="Subscribing..."
              icon={<Send className="w-4 h-4" />}
            />
          </motion.form>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ once: false }}
            className="text-sm text-base-content/70 mt-4"
          >
            We respect your privacy.&nbsp; You can&nbsp;
            <button
              className="text-primary cursor-pointer hover:underline inline p-0 m-0 bg-transparent border-0"
              onClick={() => setActiveTab("unsubscribe")}
              type="button"
            >
              unsubscribe
            </button>
            &nbsp;at any time.
          </motion.div>
        </motion.div>
      )}
    </>
  );
};

export default NewsLetterSubscribe;
