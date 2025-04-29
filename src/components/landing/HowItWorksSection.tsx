"use client";

import { motion } from "framer-motion";
import { Upload, FileText, Sparkles, CheckCircle } from "lucide-react";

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
    <section className="py-20 bg-base-100">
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
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
