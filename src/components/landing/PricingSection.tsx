"use client";

import { motion } from "framer-motion";
import PricingCard from "./sub_components/PricingCard";

const pricingTiers = [
  {
    name: "Basic",
    price: "Free",
    description: "Perfect for trying out our service",
    features: [
      "1 resume analysis per month",
      "Basic feedback and suggestions",
      "Standard formatting check",
      "Email support",
    ],
    popular: false,
  },
  {
    name: "Pro",
    price: "$5.99",
    period: "/month",
    description: "Best for active job seekers",
    features: [
      "20 resume analyses per month",
      "Advanced AI feedback",
      "ATS optimization",
      "Priority email support",
      "Resume templates",
    ],
    popular: true,
  },
  {
    name: "Enterprise",
    price: "$9.99",
    period: "/month",
    description: "For professionals and teams",
    features: [
      "Unlimited resume analyses",
      "Premium AI feedback",
      "Custom ATS optimization",
      "24/7 priority support",
      "Team collaboration",
      "API access",
    ],
    popular: false,
  },
];

const PricingSection = () => {
  const title = "Simple, Transparent Pricing";
  const subtitle = "Choose the plan that's right for you";
  return (
    <section className="py-20 bg-base-100" id="pricing-section">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: false }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">{title}</h2>
          <p className="text-lg text-base-content/70">{subtitle}</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pricingTiers.map((tier, index) => (
            <PricingCard key={index} tier={tier} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
