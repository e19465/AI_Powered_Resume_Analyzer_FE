"use client";

import { TOOL_PAGE_URLS } from "@/constants/pageUrls";
import Image from "next/image";
import { SHARED_IMAGE_LINKS } from "@/constants/imageLinks";
import { ProgressLink } from "@/components/nprogress/NProgressHandler";
import { motion } from "framer-motion";
import { FileText, ArrowRight } from "lucide-react";
///////////////////////////////////////////////////////////////

const EmptyAnalysisCard = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full mx-auto"
    >
      <div className="card bg-base-100 w-full">
        <div className="card-body p-6 md:p-8 w-full">
          <div className="flex flex-col md:flex-row items-center gap-2 w-full">
            <motion.div
              className="flex-shrink-0 w-1/2"
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Image
                src={SHARED_IMAGE_LINKS.EMPTY_ANALYSIS}
                alt="No analyses yet"
                width={300}
                height={300}
                className="object-contain w-full h-auto"
                loading="lazy"
              />
            </motion.div>

            <motion.div
              className="flex flex-col items-center md:items-start text-center md:text-left"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <h2 className="text-2xl font-bold mb-3 text-primary">
                Start Your Resume Analysis
              </h2>
              <p className="text-base-content/70 mb-6 text-base max-w-sm">
                Begin your journey to optimize your resumes with our powerful
                analysis tools and expert recommendations
              </p>

              <ProgressLink
                href={TOOL_PAGE_URLS.RESUME_ANALYZER}
                className="btn btn-primary gap-2 text-base px-6 py-2 hover:scale-105 transition-transform"
              >
                <FileText className="w-4 h-4" />
                Begin Journey
                <ArrowRight className="w-4 h-4" />
              </ProgressLink>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default EmptyAnalysisCard;
