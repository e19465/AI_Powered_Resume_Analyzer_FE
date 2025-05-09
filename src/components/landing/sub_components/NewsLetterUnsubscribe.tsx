"use client";

import { motion } from "framer-motion";
import { BellOff } from "lucide-react";
import CustomButton from "@/components/shared/CustomButton";
import { useState } from "react";
import { useResponseHandler } from "@/hooks/useResponseHandler";
import newsLetterService from "@/services/NewsLetterService";
import NewsLetterSuccessMessage from "./NewsLetterSuccessMessage";
///////////////////////////////////////////////////////////////////////

interface NewsLetterUnsubscribeProps {
  setActiveTab: (tab: "subscribe" | "unsubscribe") => void;
}

///////////////////////////////////////////////////////////////////////

const UnsubscribeSection = ({ setActiveTab }: NewsLetterUnsubscribeProps) => {
  const [email, setEmail] = useState("");
  const [isUnsubscribing, setIsUnsubscribing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const { handleError, handleSuccess } = useResponseHandler();

  const handleUnsubscribe = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      setIsUnsubscribing(true);
      const response = await newsLetterService.sendUnsubscribeLinkEmail(email);
      handleSuccess(
        response,
        "Unsubscription email has been sent successfully"
      );
      setEmail("");
      setIsSuccess(true);
      setTimeout(() => {
        setIsSuccess(false);
        setActiveTab("subscribe");
      }, 10000);
    } catch (error: any) {
      handleError(error?.response?.data, "Failed to send unsubscription email");
    } finally {
      setIsUnsubscribing(false);
    }
  };
  return (
    <>
      {isSuccess ? (
        <NewsLetterSuccessMessage subscribe={false} />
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
            Unsubscribe
          </motion.h2>
          <motion.p
            className="text-lg text-base-content/70 mb-8"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
          >
            Don&#39;t want to receive updates anymore? Enter your email below to
            unsubscribe.
          </motion.p>

          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: false }}
            className="flex flex-col sm:flex-row gap-4"
            onSubmit={handleUnsubscribe}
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
              type="submit"
              text="Unsubscribe"
              className="btn-error gap-2 text-error-content"
              isLoading={isUnsubscribing}
              loadingText="Unsubscribing..."
              icon={<BellOff className="w-4 h-4" />}
            />
          </motion.form>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ once: false }}
            className="text-sm text-base-content/70 mt-4"
          >
            We&#39;re sorry to see you go. You can&nbsp;
            <button
              className="text-primary cursor-pointer hover:underline inline p-0 m-0 bg-transparent border-0"
              onClick={() => setActiveTab("subscribe")}
              type="button"
            >
              subscribe
            </button>
            &nbsp;anytime.
          </motion.div>
        </motion.div>
      )}
    </>
  );
};

export default UnsubscribeSection;
