"use client";

import { motion } from "framer-motion";
import { Upload, FileText, Sparkles, CheckCircle } from "lucide-react";
import HowItWorksCard from "./sub_components/HowItWorksCard";

const steps = [
  {
    icon: <Upload className="w-8 h-8 text-primary" />,
    title: "Upload Your Resume",
    description: "Simply upload your resume in PDF or DOCX format.",
  },
  {
    icon: <FileText className="w-8 h-8 text-primary" />,
    title: "AI Analysis",
    description: "Our AI scans your resume for key elements and improvements.",
  },
  {
    icon: <Sparkles className="w-8 h-8 text-primary" />,
    title: "Get Recommendations",
    description: "Receive detailed feedback and suggestions for improvement.",
  },
  {
    icon: <CheckCircle className="w-8 h-8 text-primary" />,
    title: "Apply Changes",
    description: "Implement the suggestions and create a stronger resume.",
  },
];

const HowItWorksSection = () => {
  return (
    <section className="py-20 bg-base-100" id="how-it-works-section">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: false }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">How It Works</h2>
          <p className="text-lg text-base-content/70">
            Simple steps to improve your resume
          </p>
        </motion.div>

        <div className="relative">
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-primary/20 -translate-y-1/2" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <HowItWorksCard key={index} step={step} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
