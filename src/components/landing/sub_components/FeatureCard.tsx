"use client";

import { motion } from "framer-motion";
///////////////////////////////////////////////////////////////

interface FeatureCardProps {
  feature: {
    icon: React.ReactNode;
    title: string;
    description: string;
  };
  index: number;
}

///////////////////////////////////////////////////////////////

const FeatureCard = ({ feature, index }: FeatureCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{
        scale: 1.05,
        transition: { duration: 0.2 },
      }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: false }}
      className="card bg-base-100 shadow-xl hover:shadow-2xl transition-shadow duration-300"
    >
      <div className="card-body items-center text-center">
        <motion.div
          whileHover={{ scale: 1.1, rotate: 5 }}
          transition={{ duration: 0.2 }}
          className="mb-4"
        >
          {feature.icon}
        </motion.div>
        <h3 className="card-title text-xl mb-2">{feature.title}</h3>
        <p className="text-base-content/70">{feature.description}</p>
      </div>
    </motion.div>
  );
};

export default FeatureCard;
