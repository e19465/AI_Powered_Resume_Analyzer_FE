"use client";

import { motion } from "framer-motion";
import { Send } from "lucide-react";
import { useState } from "react";
import NewsLetterAlreadySubscriber from "./sub_components/NewsLetterAlreadySubscriber";
import NewsLetterActivatingSuccess from "./sub_components/NewsLetterActivatingSuccess";
import CustomButton from "../shared/CustomButton";
import newsLetterService from "@/services/NewsLetterService";
import { useResponseHandler } from "@/hooks/useResponseHandler";
///////////////////////////////////////////////////////////////////////

const NewsletterSection = () => {
  const [email, setEmail] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [isAlreadySubcriber, setIsAlreadySubcriber] = useState(false); // Set to true for testing
  const [isSubscribing, setIsSubscribing] = useState(false);
  const [isUnsubscribing, setIsUnsubscribing] = useState(false);
  const { handleError, handleSuccess } = useResponseHandler();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      setIsSubscribing(true);
      await newsLetterService.subscribeToNewsLetter(email);
      setIsSuccess(true);

      // Set isAlreadySubcriber to true after 3 seconds
      setTimeout(() => {
        setIsAlreadySubcriber(true);
      }, 3000);
    } catch (error) {
      console.error(error);
    } finally {
      setIsSubscribing(false);
    }
  };

  const handleUnsubscribe = async () => {
    try {
      const response = await newsLetterService.unsubscribeFromNewsLetter(
        "test@gmail.com"
      );
      setIsUnsubscribing(true);
      await new Promise((resolve) => setTimeout(resolve, 15000));
      handleSuccess(response, "Unsubscribed successfully");
      setIsAlreadySubcriber(false);
    } catch (error: any) {
      handleError(error?.response?.data, "Failed to unsubscribe");
    } finally {
      setIsUnsubscribing(false);
    }
  };

  return (
    <section className="py-20 bg-base-200" id="newsletter-section">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: false }}
          className="max-w-2xl mx-auto text-center"
        >
          {isAlreadySubcriber ? (
            <NewsLetterAlreadySubscriber
              setIsAlreadySubcriber={setIsAlreadySubcriber}
              handleUnsubscribe={handleUnsubscribe}
              isUnsubscribing={isUnsubscribing}
            />
          ) : isSuccess ? (
            <NewsLetterActivatingSuccess />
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

              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                viewport={{ once: false }}
                className="text-sm text-base-content/70 mt-4"
              >
                We respect your privacy. Unsubscribe at any time.
              </motion.p>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default NewsletterSection;
