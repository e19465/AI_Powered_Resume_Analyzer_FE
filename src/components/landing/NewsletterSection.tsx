"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import NewsLetterSubscribe from "./sub_components/NewsLetterSubscribe";
import NewsLetterUnsubscribe from "./sub_components/NewsLetterUnsubscribe";
///////////////////////////////////////////////////////////////////////

const NewsletterSection = () => {
  const [activeTab, setActiveTab] = useState<"subscribe" | "unsubscribe">(
    "subscribe"
  );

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
          {activeTab === "subscribe" ? (
            <NewsLetterSubscribe setActiveTab={setActiveTab} />
          ) : (
            <NewsLetterUnsubscribe setActiveTab={setActiveTab} />
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default NewsletterSection;
