"use client";

import { motion } from "framer-motion";
import PricingCard from "./sub_components/PricingCard";
import pricingService from "@/services/PricingService";
import { useState, useEffect } from "react";
import Spinner from "../shared/Spinner";

interface Feature {
  id: number;
  text: string;
}

interface PricingTier {
  id: number;
  name: string;
  price: string;
  period: string;
  description: string;
  notes: string;
  popular: boolean;
  features: Feature[];
}

const PricingSection = () => {
  const [pricingTiers, setPricingTiers] = useState<PricingTier[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPricingTiers = async () => {
      try {
        setLoading(true);
        const response = await pricingService.getAllPricing();
        setPricingTiers(response?.data);
      } catch (error: any) {
        console.log("Error fetching pricing tiers:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchPricingTiers();
  }, []);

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

        {loading ? (
          <Spinner />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {pricingTiers?.map((tier, index) => (
              <PricingCard key={index} tier={tier} index={index} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default PricingSection;
