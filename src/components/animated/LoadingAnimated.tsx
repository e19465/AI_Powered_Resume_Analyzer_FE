"use client";

import { AnimatePresence } from "framer-motion";
import { motion } from "framer-motion";
import { Loader2, Sparkles } from "lucide-react";
import React, { useEffect, useState } from "react";
///////////////////////////////////////////////////////////////

interface LoadingAnimatedProps {
  titles: string[];
  heading: string;
}
///////////////////////////////////////////////////////////////

const LoadingAnimated = ({ titles, heading }: LoadingAnimatedProps) => {
  const [currentTitleIndex, setCurrentTitleIndex] = useState(0);

  useEffect(() => {
    if (titles.length === 0) return;

    let index = 0;
    let goingForward = true;

    const interval = setInterval(() => {
      if (titles.length <= 2) {
        // For 1 or 2 titles, just loop normally
        setCurrentTitleIndex((prev) => (prev + 1) % titles.length);
      } else if (index < titles.length - 2) {
        index += 1;
        setCurrentTitleIndex(index);
      } else {
        // Flip between last two titles
        if (goingForward) {
          index = titles.length - 1;
        } else {
          index = titles.length - 2;
        }
        goingForward = !goingForward;
        setCurrentTitleIndex(index);
      }
    }, 2500);

    return () => clearInterval(interval);
  }, [titles]);

  return (
    <div>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="text-sm text-primary-content leading-1 mb-8 tracking-wider uppercase font-medium"
      >
        {heading}
      </motion.p>

      <div className="space-y-8">
        <div className="relative h-10">
          <AnimatePresence mode="wait">
            <motion.p
              key={currentTitleIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="text-lg md:text-2xl text-primary font-semibold"
            >
              {titles[currentTitleIndex]}
            </motion.p>
          </AnimatePresence>
        </div>
        <div className="relative">
          <motion.div
            className="flex justify-center"
            animate={{
              rotate: 360,
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <Loader2 className="w-12 h-12 text-indigo-600" />
          </motion.div>
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <div className="w-24 h-24 border-4 border-indigo-200 rounded-full" />
          </motion.div>
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            animate={{
              scale: [1, 1.4, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <div className="w-32 h-32 border-4 border-blue-200 rounded-full" />
          </motion.div>
        </div>
        <motion.div
          className="flex justify-center space-x-2"
          animate={{
            y: [0, -5, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Sparkles className="w-5 h-5 text-indigo-400" />
          <Sparkles className="w-5 h-5 text-blue-400" />
          <Sparkles className="w-5 h-5 text-purple-400" />
        </motion.div>
      </div>
    </div>
  );
};

export default LoadingAnimated;
