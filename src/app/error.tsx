"use client";

import { COMMON_PAGE_URLS } from "@/constants/pageUrls";
import { motion } from "framer-motion";
import {
  Home,
  Server,
  Triangle,
  Circle,
  Square,
  Star,
  Hexagon,
  Octagon,
} from "lucide-react";
import Link from "next/link";
///////////////////////////////////////////////////////////////

const ServerErrorPage = () => {
  const title = "Oops! Something went wrong on our end.";
  const description =
    "Don't worry, our team has been notified and we're working to fix it.";
  return (
    <div className="min-h-screen bg-gradient-to-br from-base-100 to-base-200 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Large background shapes */}
      <motion.div
        className="absolute -top-32 -left-32 w-[500px] h-[500px] bg-error/20 rounded-full blur-3xl"
        animate={{
          x: [0, 200, 0],
          y: [0, 100, 0],
          scale: [1, 1.3, 1],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          repeatType: "reverse",
        }}
      />
      <motion.div
        className="absolute -bottom-32 -right-32 w-[600px] h-[600px] bg-warning/20 rounded-full blur-3xl"
        animate={{
          x: [0, -200, 0],
          y: [0, -100, 0],
          scale: [1, 1.3, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          repeatType: "reverse",
        }}
      />

      {/* Animated shapes and icons */}
      <motion.div
        className="absolute top-1/4 left-1/4 text-error"
        animate={{
          rotate: [0, 360],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          repeatType: "loop",
        }}
      >
        <Triangle className="w-16 h-16" />
      </motion.div>

      <motion.div
        className="absolute top-3/4 right-1/4 text-warning"
        animate={{
          rotate: [360, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          repeatType: "loop",
        }}
      >
        <Circle className="w-20 h-20" />
      </motion.div>

      <motion.div
        className="absolute bottom-1/4 left-3/4 text-accent"
        animate={{
          rotate: [0, 360],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          repeatType: "loop",
        }}
      >
        <Square className="w-14 h-14" />
      </motion.div>

      <motion.div
        className="absolute top-1/3 right-1/3 text-info"
        animate={{
          rotate: [360, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          repeatType: "loop",
        }}
      >
        <Star className="w-18 h-18" />
      </motion.div>

      <motion.div
        className="absolute bottom-1/3 left-1/3 text-success"
        animate={{
          rotate: [0, 360],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 11,
          repeat: Infinity,
          repeatType: "loop",
        }}
      >
        <Hexagon className="w-16 h-16" />
      </motion.div>

      <motion.div
        className="absolute top-2/3 right-2/3 text-primary"
        animate={{
          rotate: [360, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 13,
          repeat: Infinity,
          repeatType: "loop",
        }}
      >
        <Octagon className="w-14 h-14" />
      </motion.div>

      <div className="max-w-4xl w-full relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="card bg-transparent backdrop-blur-xs shadow-2xl border border-base-300"
        >
          <div className="card-body items-center text-center">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="mb-4"
            >
              <span className="text-4xl font-extrabold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent animate-gradient-x hover:scale-105 transition-transform duration-300 cursor-default tracking-wider">
                Resume Analyzer
              </span>
            </motion.div>

            <motion.div
              animate={{
                scale: [1, 1.1, 1],
                rotate: [0, 5, -5, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                repeatType: "reverse",
              }}
            >
              <Server className="w-24 h-24 text-error" />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-6xl font-bold text-error mt-4"
            >
              500
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-xl mt-4"
            >
              {title}
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-lg mt-2 text-base-content font-semibold"
            >
              {description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mt-8"
            >
              <Link
                href={COMMON_PAGE_URLS.HOME}
                className="btn btn-primary btn-lg gap-2 bg-gradient-to-r from-primary to-primary-focus hover:from-primary-focus hover:to-primary text-white shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <Home className="w-5 h-5" />
                Return to Homepage
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ServerErrorPage;
