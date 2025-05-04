"use client";

import { motion } from "framer-motion";

const HeadSection = ({
  title,
  description,
}: {
  title: string;
  description: string;
}) => {
  return (
    <section className="hero min-h-[40vh] bg-base-200 border-b border-primary/20">
      <div className="hero-content text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <h1 className="text-5xl font-bold">{title}</h1>
          <p className="py-6 text-xl">{description}</p>
        </motion.div>
      </div>
    </section>
  );
};

export default HeadSection;
