"use client";

import { motion } from "framer-motion";
///////////////////////////////////////////////////////////////

interface JobDescriptionTextareaProps {
  value: string;
  onChange: (value: string) => void;
}
///////////////////////////////////////////////////////////////

const JobDescriptionTextarea: React.FC<JobDescriptionTextareaProps> = ({
  value,
  onChange,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="card bg-base-100 shadow-xl w-full border border-primary/20"
    >
      <div className="card-body">
        <h2 className="card-title">Job Description</h2>
        <textarea
          className="textarea textarea-bordered h-32 w-full"
          placeholder="Enter the job description here..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      </div>
    </motion.div>
  );
};

export default JobDescriptionTextarea;
