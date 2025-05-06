"use client";

import React from "react";
import { motion } from "framer-motion";
import ResultCard from "./ResultCard";
///////////////////////////////////////////////////////////////

interface AnalysisResult {
  resume_id: number;
  original_filename: string;
  file_url: string;
  score: number;
  strengths: string[];
  improvements: string[];
}
///////////////////////////////////////////////////////////////

const AnalyzerResults = ({
  title,
  results,
  bestMatch,
}: {
  title: string;
  results: AnalysisResult[];
  bestMatch: number;
}) => {
  // Sort results by score in descending order
  const sortedResults = [...results].sort((a, b) => b.score - a.score);

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold text-center text-primary bg-primary/10 p-2 rounded-lg">
        {title}
      </h2>
      {sortedResults.length > 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="space-y-6"
        >
          {sortedResults.map((result, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <ResultCard
                result={{
                  resume_id: result.resume_id,
                  original_filename: result.original_filename,
                  file_url: result.file_url,
                  score: result.score,
                  strengths: result.strengths,
                  improvements: result.improvements,
                }}
                isBestMatch={result.resume_id === bestMatch}
              />
            </motion.div>
          ))}
        </motion.div>
      ) : null}
    </div>
  );
};

export default AnalyzerResults;
