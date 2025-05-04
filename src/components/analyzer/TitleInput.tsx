"use client";

import { motion } from "framer-motion";
///////////////////////////////////////////////////////////////

interface TitleInputProps {
  value: string;
  onChange: (value: string) => void;
}
///////////////////////////////////////////////////////////////

const TitleInput: React.FC<TitleInputProps> = ({ value, onChange }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="card bg-base-100 shadow-xl w-full border border-primary/20"
    >
      <div className="card-body">
        <h2 className="card-title">Title</h2>
        <input
          type="text"
          className="input input-bordered w-full"
          placeholder="Enter a title for your analysis here..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      </div>
    </motion.div>
  );
};

export default TitleInput;
