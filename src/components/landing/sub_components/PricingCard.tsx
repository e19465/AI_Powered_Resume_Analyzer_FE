"use client";

import CustomButton from "@/components/shared/CustomButton";
import { TOOL_PAGE_URLS } from "@/constants/pageUrls";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { useRouter } from "next/navigation";
///////////////////////////////////////////////////////////////////////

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

interface PricingCardProps {
  tier: PricingTier;
  index: number;
}

///////////////////////////////////////////////////////////////////////

const PricingCard = ({ tier, index }: PricingCardProps) => {
  const router = useRouter();
  const handleGetStarted = (id: number, name: string) => {
    if (name === "Basic") {
      router.push(TOOL_PAGE_URLS.RESUME_ANALYZER);
    } else if (name === "Pro") {
      alert("We will introduce this feature soon");
    } else if (name === "Enterprise") {
      alert("We will introduce this feature soon");
    }
  };
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: false }}
      whileHover={{
        scale: 1.03,
        transition: { duration: 0.2 },
      }}
      className={`card bg-base-200 shadow-xl hover:shadow-2xl transition-shadow duration-300 ${
        tier?.popular ? "border-2 border-primary" : ""
      }`}
    >
      <div className="card-body">
        {tier?.popular && (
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
          {tier?.period && (
            <span className="text-base-content/70 ml-1">{tier.period}</span>
          )}
        </div>
        <p className="text-base-content/70 mb-6">{tier?.description}</p>
        <ul className="space-y-3 mb-8">
          {tier?.features.map((feature: Feature) => (
            <motion.li
              key={feature?.id}
              className="flex items-center gap-2"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: feature?.id * 0.01 }}
              viewport={{ once: false }}
            >
              <Check className="w-5 h-5 text-primary" />
              <span>{feature?.text}</span>
            </motion.li>
          ))}
        </ul>
        <CustomButton
          text="Get Started"
          className={`btn-block ${
            tier?.popular ? "btn-primary" : "btn-outline"
          }`}
          onClick={() => handleGetStarted(tier?.id, tier?.name)}
        />
      </div>
    </motion.div>
  );
};

export default PricingCard;
