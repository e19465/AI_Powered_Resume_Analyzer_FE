"use client";

import React from "react";
import { motion } from "framer-motion";

interface JobDescriptionProps {
  text: string;
}

const JobDescription: React.FC<JobDescriptionProps> = ({ text }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full"
    >
      <label className="label">
        <span className="label-text text-lg font-medium">Job Description</span>
      </label>
      <textarea
        className="textarea textarea-bordered w-full min-h-[100px] bg-base-200/50"
        value={text}
        disabled={true}
        readOnly
      />
      <p className="text-sm text-base-content/60 mt-1">
        This is the role description used for analysis.
      </p>
    </motion.div>
  );
};

export default JobDescription;
