"use client";

import { motion } from "framer-motion";
import { Brain, FileText, Shield, Zap } from "lucide-react";
import FeatureCard from "./sub_components/FeatureCard";

const features = [
  {
    icon: <Brain className="w-12 h-12 text-primary" />,
    title: "AI-Powered Analysis",
    description:
      "Advanced AI algorithms analyze your resume for key skills, experience, and formatting.",
  },
  {
    icon: <FileText className="w-12 h-12 text-primary" />,
    title: "Detailed Feedback",
    description:
      "Get comprehensive feedback on content, structure, and ATS compatibility.",
  },
  {
    icon: <Shield className="w-12 h-12 text-primary" />,
    title: "Privacy Focused",
    description: "Your data is secure and never shared with third parties.",
  },
  {
    icon: <Zap className="w-12 h-12 text-primary" />,
    title: "Instant Results",
    description: "Receive detailed analysis and recommendations in seconds.",
  },
];

const FeaturesSection = () => {
  return (
    <section className="py-20 bg-base-200" id="features-section">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: false }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">Powerful Features</h2>
          <p className="text-lg text-base-content/70">
            Everything you need to create the perfect resume
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <FeatureCard key={index} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
