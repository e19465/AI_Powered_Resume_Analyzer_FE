"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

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
    price: "$9.99",
    period: "/month",
    description: "Best for active job seekers",
    features: [
      "5 resume analyses per month",
      "Advanced AI feedback",
      "ATS optimization",
      "Priority email support",
      "Resume templates",
    ],
    popular: true,
  },
  {
    name: "Enterprise",
    price: "$29.99",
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
  return (
    <section className="py-20 bg-base-100">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: false }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-lg text-base-content/70">
            Choose the plan that's right for you
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pricingTiers.map((tier, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: false }}
              whileHover={{
                scale: 1.03,
                transition: { duration: 0.2 },
              }}
              className={`card bg-base-200 shadow-xl hover:shadow-2xl transition-shadow duration-300 ${
                tier.popular ? "border-2 border-primary" : ""
              }`}
            >
              <div className="card-body">
                {tier.popular && (
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ duration: 0.3 }}
                    viewport={{ once: false }}
                    className="badge badge-primary absolute top-4 right-4"
                  >
                    Popular
                  </motion.div>
                )}
                <h3 className="card-title text-2xl mb-2">{tier.name}</h3>
                <div className="flex items-baseline mb-4">
                  <span className="text-4xl font-bold">{tier.price}</span>
                  {tier.period && (
                    <span className="text-base-content/70 ml-1">
                      {tier.period}
                    </span>
                  )}
                </div>
                <p className="text-base-content/70 mb-6">{tier.description}</p>
                <ul className="space-y-3 mb-8">
                  {tier.features.map((feature, featureIndex) => (
                    <motion.li
                      key={featureIndex}
                      className="flex items-center gap-2"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: featureIndex * 0.1 }}
                      viewport={{ once: false }}
                    >
                      <Check className="w-5 h-5 text-primary" />
                      <span>{feature}</span>
                    </motion.li>
                  ))}
                </ul>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`btn btn-block ${
                    tier.popular ? "btn-primary" : "btn-outline"
                  }`}
                >
                  Get Started
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
