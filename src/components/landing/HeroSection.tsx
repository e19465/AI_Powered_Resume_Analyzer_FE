"use client";

import { SHARED_IMAGE_LINKS } from "@/constants/imageLinks";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { ProgressLink } from "../nprogress/NProgressHandler";
import {
  AUTH_PAGE_URLS,
  REDIRECT_KEYS,
  TOOL_PAGE_URLS,
} from "@/constants/pageUrls";
import {
  LOCAL_STORAGE_KEYS,
  SESSION_STORAGE_KEYS,
  SLOGAN,
} from "@/constants/shared";
import HeroBackground from "./sub_components/HeroBackground";
import Image from "next/image";
import {
  clearValueFromLocalStorage,
  isUserLoggedIn,
  setValueToLocalStorage,
} from "@/utils/localStorage";
import { useState, useEffect } from "react";
import {
  clearSessionStorageValue,
  setSessionStorageValue,
} from "@/utils/sessionStorage";
///////////////////////////////////////////////////////////////

const HeroSection = () => {
  const [isSignedIn, setIsSignedIn] = useState(false);

  useEffect(() => {
    setIsSignedIn(isUserLoggedIn());
  }, []);

  const title = "AI-Powered Resume Analysis";
  const description =
    "Elevate your resume with AI-powered analysis. Get instant feedback on your CV's effectiveness, optimize it for job applications, and help recruiters find the perfect match for their positions.";

  return (
    <section
      className="w-full min-h-[60vh] flex items-center justify-center px-4 py-8 md:py-16 bg-base-300 relative overflow-hidden"
      id="hero-section"
    >
      <HeroBackground />
      <div className="container mx-auto relative z-10">
        <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8">
          {/* Image Section */}
          <motion.div
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            initial={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.8 }}
            className="w-full md:w-1/2 max-w-lg mx-auto md:ml-auto md:mr-0"
          >
            <div className="relative">
              <Image
                src={SHARED_IMAGE_LINKS.HERO}
                alt="Business Illustration"
                className="w-full h-auto max-h-[500px] object-contain"
                width={500}
                height={500}
              />
            </div>
          </motion.div>

          {/* Text Section */}
          <motion.div
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            initial={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full md:w-1/2 text-center md:text-left space-y-6 p-6"
          >
            <div className="space-y-2">
              <h1 className="text-3xl md:text-5xl font-extrabold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent leading-tight">
                {title}
              </h1>
              <div className="divider divider-primary w-24 mx-auto md:mx-0"></div>
            </div>

            <div className="flex flex-col items-start gap-2">
              <h3 className="text-xl md:text-2xl font-bold tracking-wide bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                {SLOGAN}
              </h3>
            </div>

            <div className="prose prose-lg">
              <p className="text-base-content/80 leading-relaxed">
                {description}
              </p>
            </div>

            {/* CTA Button */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <ProgressLink
                onClick={() => {
                  if (!isSignedIn) {
                    setSessionStorageValue(
                      SESSION_STORAGE_KEYS.REDIRECT_KEY,
                      REDIRECT_KEYS.RESUME_ANALYZER
                    );
                  }
                }}
                href={
                  isSignedIn
                    ? TOOL_PAGE_URLS.RESUME_ANALYZER
                    : AUTH_PAGE_URLS.SIGN_IN
                }
                className=""
              >
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center btn gap-2 normal-case bg-gradient-to-r from-base-200 to-base-300 hover:from-base-300 hover:to-base-200 text-base-content font-semibold shadow-lg hover:shadow-xl transition-all duration-300 border border-primary rounded-lg px-6"
                >
                  Get Started
                  <ArrowRight className="ml-2 h-5 w-5" />
                </motion.div>
              </ProgressLink>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
