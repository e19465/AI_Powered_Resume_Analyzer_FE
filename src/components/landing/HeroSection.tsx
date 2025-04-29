"use client";

import { SHARED_IMAGE_LINKS } from "@/constants/imageLinks";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Circle,
  Square,
  Triangle,
  Star,
  Hexagon,
} from "lucide-react";
import { ProgressLink } from "../nprogress/NProgressHandler";
import { AUTH_PAGE_URLS, TOOL_PAGE_URLS } from "@/constants/pageUrls";
import { SLOGAN } from "@/constants/shared";
///////////////////////////////////////////////////////////////

const HeroSection = () => {
  //TODO: implement actual authentication
  const isSignedIn = true;

  return (
    <section className="w-full min-h-[60vh] flex items-center justify-center px-4 py-8 md:py-16 bg-base-300 relative overflow-hidden">
      <BackgroundShapes />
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
              <img
                src={SHARED_IMAGE_LINKS.HERO}
                alt="Business Illustration"
                className="w-full h-auto max-h-[500px] object-contain"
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
                AI-Powered Resume Analysis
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
                Elevate your resume with AI-powered analysis. Get instant
                feedback on your CV's effectiveness, optimize it for job
                applications, and help recruiters find the perfect match for
                their positions.
              </p>
            </div>

            {/* CTA Button */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <ProgressLink
                href={
                  isSignedIn
                    ? TOOL_PAGE_URLS.RESUME_ANALYZER
                    : AUTH_PAGE_URLS.SIGN_IN
                }
                className="btn gap-2 normal-case bg-gradient-to-r from-base-200 to-base-300 hover:from-base-300 hover:to-base-200 text-base-content font-semibold shadow-lg hover:shadow-xl transition-all duration-300 border border-primary hover:border-base-200 rounded-lg px-6"
              >
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center"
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

///////////////////////////////////////////////////////////////

const BackgroundShapes = () => {
  const shapes = [
    {
      Icon: Circle,
      size: 40,
      color: "text-primary/60",
      delay: 0,
      x: 10,
      y: 20,
    },
    {
      Icon: Square,
      size: 30,
      color: "text-secondary/60",
      delay: 0.2,
      x: 80,
      y: 40,
    },
    {
      Icon: Triangle,
      size: 50,
      color: "text-accent/60",
      delay: 0.4,
      x: 5,
      y: 70,
    },
    {
      Icon: Star,
      size: 35,
      color: "text-primary/60",
      delay: 0.6,
      x: 70,
      y: 10,
    },
    {
      Icon: Hexagon,
      size: 45,
      color: "text-secondary/60",
      delay: 0.8,
      x: 95,
      y: 50,
    },
    {
      Icon: Circle,
      size: 25,
      color: "text-accent/60",
      delay: 1.0,
      x: 20,
      y: 80,
    },
    {
      Icon: Square,
      size: 28,
      color: "text-primary/60",
      delay: 1.2,
      x: 90,
      y: 70,
    },
    {
      Icon: Triangle,
      size: 40,
      color: "text-secondary/60",
      delay: 1.4,
      x: 3,
      y: 15,
    },
    {
      Icon: Star,
      size: 30,
      color: "text-accent/60",
      delay: 1.6,
      x: 40,
      y: 90,
    },
    {
      Icon: Hexagon,
      size: 35,
      color: "text-primary/60",
      delay: 1.8,
      x: 98,
      y: 85,
    },
  ];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {shapes.map(({ Icon, size, color, delay, x, y }, index) => (
        <motion.div
          key={index}
          initial={{
            opacity: 0.6,
            scale: 0.8,
            x: "-50%",
            y: "-50%",
          }}
          animate={{
            opacity: [0.6, 1, 0.6],
            scale: [0.8, 1, 0.8],
            x: ["-50%", "-40%", "-50%"],
            y: ["-50%", "-60%", "-50%"],
            rotate: [0, 15, 0],
          }}
          transition={{
            duration: 10,
            delay: delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className={`absolute ${color}`}
          style={{
            left: `${x}%`,
            top: `${y}%`,
          }}
        >
          <Icon size={size} />
        </motion.div>
      ))}
    </div>
  );
};
