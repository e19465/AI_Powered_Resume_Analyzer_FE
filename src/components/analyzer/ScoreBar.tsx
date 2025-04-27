"use client";

import { motion } from "framer-motion";
///////////////////////////////////////////////////////////////

interface ScoreBarProps {
  score: number;
}
///////////////////////////////////////////////////////////////

const getScoreColor = (score: number): string => {
  if (score <= 2) return "bg-error";
  if (score <= 5) return "bg-warning";
  if (score <= 7) return "bg-success/70";
  if (score <= 9) return "bg-success";
  return "bg-info";
};

///////////////////////////////////////////////////////////////

const ScoreBar: React.FC<ScoreBarProps> = ({ score }) => {
  const percentage = (score / 10) * 100;
  const color = getScoreColor(score);

  return (
    <div className="w-full">
      <div className="flex justify-between mb-1">
        <span className="text-sm font-medium">
          Score: {score.toFixed(1)}/10
        </span>
      </div>
      <div className="w-full bg-base-200 rounded-full h-2.5">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
          className={`h-2.5 rounded-full ${color}`}
        />
      </div>
    </div>
  );
};

export default ScoreBar;
