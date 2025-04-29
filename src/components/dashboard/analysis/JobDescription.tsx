"use client";

import React from "react";
import { motion } from "framer-motion";
import { Info } from "lucide-react";

interface JobDescriptionProps {
  text: string;
}

const JobDescription: React.FC<JobDescriptionProps> = ({ text }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full bg-base-100 rounded-lg shadow-lg p-6"
    >
      <div className="flex items-center gap-2 mb-4">
        <div className="w-2 h-6 bg-primary rounded-full"></div>
        <h2 className="text-xl font-bold text-base-content">Job Description</h2>
      </div>

      <div className="relative">
        <textarea
          className="textarea textarea-bordered w-full min-h-[150px] bg-base-200/50 text-base-content/90 
                   focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all duration-200
                   placeholder:text-base-content/40"
          value={text}
          disabled={true}
          readOnly
          placeholder="No job description provided..."
        />
        <div className="absolute top-2 right-2">
          <div className="badge badge-primary badge-sm">Analysis Source</div>
        </div>
      </div>

      <div className="mt-3 flex items-center gap-2 text-sm text-base-content/60">
        <Info className="h-4 w-4" />
        <span>This is the role description used for analysis</span>
      </div>
    </motion.div>
  );
};

export default JobDescription;
