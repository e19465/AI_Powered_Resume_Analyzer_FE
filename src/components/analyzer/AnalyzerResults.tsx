"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";
import ResultCard from "./ResultCard";

interface AnalysisResult {
  filename: string;
  fileUrl: string;
  score: number;
  strengths: string[];
  improvements: string[];
  isBestMatch: boolean;
}

const AnalyzerResults = ({ results }: { results: AnalysisResult[] }) => {
  console.log("results", results);
  return (
    <div className="space-y-6">
      {results.length > 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="space-y-6"
        >
          {results.map((result, index) => (
            <ResultCard key={index} {...result} />
          ))}
        </motion.div>
      ) : null}
    </div>
  );
};

export default AnalyzerResults;
