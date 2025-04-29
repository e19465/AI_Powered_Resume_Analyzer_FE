"use client";

import { motion } from "framer-motion";
import React from "react";

///////////////////////////////////////////////////////////////////////

interface HowItWorksCardProps {
  step: {
    icon: React.ReactNode;
    title: string;
    description: string;
  };
  index: number;
}

///////////////////////////////////////////////////////////////////////

const HowItWorksCard = ({ step, index }: HowItWorksCardProps) => {
  return (
    <motion.div
      key={index}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{
        scale: 1.05,
        transition: { duration: 0.2 },
      }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: false }}
      className="relative"
    >
      <motion.div
        className="card bg-base-200 shadow-xl hover:shadow-2xl transition-shadow duration-300"
        whileHover={{
          y: -5,
          boxShadow:
            "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)",
        }}
      >
        <div className="card-body items-center text-center">
          <motion.div
            className="mb-4 p-4 bg-primary/10 rounded-full"
            whileHover={{
              scale: 1.1,
              rotate: 5,
            }}
          >
            {step.icon}
          </motion.div>
          <h3 className="card-title text-xl mb-2">{step.title}</h3>
          <p className="text-base-content/70">{step.description}</p>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default HowItWorksCard;
