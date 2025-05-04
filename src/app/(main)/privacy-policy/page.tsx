"use client";

import { motion } from "framer-motion";
import { Shield, Lock, Database, Cookie } from "lucide-react";
import { ProgressLink } from "@/components/nprogress/NProgressHandler";
import { COMMON_PAGE_URLS } from "@/constants/pageUrls";

const PrivacyPolicyPage = () => {
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5 },
  };

  const sections = [
    {
      title: "Information We Collect",
      icon: <Database className="w-8 h-8" />,
      content: [
        "Personal information you provide when using our services",
        "Usage data and analytics",
        "Device and browser information",
        "Cookies and similar tracking technologies",
      ],
    },
    {
      title: "How We Use Your Information",
      icon: <Lock className="w-8 h-8" />,
      content: [
        "To provide and maintain our services",
        "To improve user experience",
        "To communicate with you",
        "To ensure security and prevent fraud",
      ],
    },
    {
      title: "Data Protection",
      icon: <Shield className="w-8 h-8" />,
      content: [
        "We implement industry-standard security measures",
        "Regular security audits and updates",
        "Limited access to personal information",
        "Secure data storage and transmission",
      ],
    },
    {
      title: "Cookies and Tracking",
      icon: <Cookie className="w-8 h-8" />,
      content: [
        "Essential cookies for website functionality",
        "Analytics cookies to improve our services",
        "Option to manage cookie preferences",
        "Third-party service providers",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-base-100">
      {/* Hero Section */}
      <section className="hero min-h-[40vh] bg-base-200">
        <div className="hero-content text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl"
          >
            <h1 className="text-5xl font-bold">Privacy Policy</h1>
            <p className="py-6 text-xl">
              Your privacy is important to us. Learn how we protect and manage
              your data.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <motion.div {...fadeInUp} className="max-w-4xl mx-auto space-y-8">
          {/* Introduction */}
          <div className="card bg-base-200 shadow-xl">
            <div className="card-body">
              <h2 className="text-2xl font-bold mb-4">Introduction</h2>
              <p className="text-lg">
                This Privacy Policy describes how we collect, use, and protect
                your personal information when you use our services. By using
                our services, you agree to the collection and use of information
                in accordance with this policy.
              </p>
            </div>
          </div>

          {/* Policy Sections */}
          {sections.map((section, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="card bg-base-200 shadow-xl"
            >
              <div className="card-body">
                <div className="flex items-center gap-4 mb-4">
                  {section.icon}
                  <h2 className="text-2xl font-bold">{section.title}</h2>
                </div>
                <ul className="space-y-2 pl-12">
                  {section.content.map((item, itemIndex) => (
                    <li key={itemIndex} className="text-lg">
                      • {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}

          {/* Contact Information */}
          <div className="card bg-base-200 shadow-xl">
            <div className="card-body">
              <h2 className="text-2xl font-bold mb-4">Contact Us</h2>
              <p className="text-lg">
                If you have any questions about this Privacy Policy, Please{" "}
                <ProgressLink
                  href={COMMON_PAGE_URLS.CONTACT}
                  className="link link-primary"
                >
                  Contact us
                </ProgressLink>
              </p>
            </div>
          </div>

          {/* Last Updated */}
          <div className="text-center text-gray-500">
            Last updated: {new Date().toLocaleDateString()}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default PrivacyPolicyPage;
