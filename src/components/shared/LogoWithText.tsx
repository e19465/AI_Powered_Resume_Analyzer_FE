"use client";

import { motion } from "framer-motion";
import { ProgressLink } from "../nprogress/NProgressHandler";
import { SHARED_IMAGE_LINKS } from "@/constants/imageLinks";
import { COMMON_PAGE_URLS } from "@/constants/pageUrls";
import Image from "next/image";

const LogoWithText = () => {
  return (
    <div className="flex-1">
      <motion.div
        className="flex items-center space-x-4"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        <ProgressLink
          href={COMMON_PAGE_URLS.HOME}
          className="flex items-center gap-4 hover:opacity-90"
        >
          <motion.div
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="p-1 bg-gradient-to-br from-primary to-secondary rounded-xl shadow-lg"
          >
            <Image
              src={SHARED_IMAGE_LINKS.LOGO}
              alt="Resume Analyzer Logo"
              width={48}
              height={48}
              className="rounded-lg hidden sm:block"
            />
            <Image
              src={SHARED_IMAGE_LINKS.LOGO}
              alt="Resume Analyzer Logo"
              width={36}
              height={36}
              className="rounded-lg sm:hidden"
            />
          </motion.div>
          <div className="flex-col hidden sm:flex">
            <motion.h1
              className="text-sm sm:text-lg md:text-xl lg:text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              Resume Analyzer
            </motion.h1>
            <motion.p
              className="text-[8px] sm:text-[10px] text-base-content/80 font-medium"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              AI-Powered Resume Analysis & Optimization
            </motion.p>
          </div>
        </ProgressLink>
      </motion.div>
    </div>
  );
};

export default LogoWithText;
