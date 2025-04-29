"use client";

import { motion } from "framer-motion";
import { Brain, FileText, Shield, Zap } from "lucide-react";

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
    <section className="py-20 bg-base-200">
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
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
