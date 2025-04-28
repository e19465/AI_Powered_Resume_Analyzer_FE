"use client";

import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, Trophy } from "lucide-react";
import ScoreBar from "./ScoreBar";
import CollapsibleSection from "./CollapsibleSection";
import ResultsUl from "./ResultsUl";
///////////////////////////////////////////////////////////////

interface AnalysisResult {
  resume_id: number;
  original_filename: string;
  file_url: string;
  score: number;
  strengths: string[];
  improvements: string[];
}

interface ResultCardProps {
  result: AnalysisResult;
  isBestMatch: boolean;
}
///////////////////////////////////////////////////////////////

const ResultCard: React.FC<ResultCardProps> = ({ result, isBestMatch }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`card bg-base-100 shadow-xl hover:shadow-2xl transition-shadow duration-300 pt-6 ${
        isBestMatch ? "ring-4 ring-primary" : "ring-1 ring-primary/20"
      }`}
    >
      <div className="card-body">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <h3 className="card-title text-lg">
              <a
                href={result.file_url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-primary transition-colors text-sm"
              >
                {result.original_filename}
                <ExternalLink className="w-4 h-4" />
              </a>
            </h3>
            {isBestMatch && (
              <div className="flex items-center justify-center gap-2 bg-primary/10 text-primary px-3 py-1 rounded-full min-w-[130px]">
                <Trophy className="w-4 h-4" />
                <span className="text-sm font-medium">Best Match</span>
              </div>
            )}
          </div>
        </div>

        <div className="divider my-2" />

        <ScoreBar score={result.score} />

        <div className="space-y-4 mt-6">
          <CollapsibleSection title="Strengths">
            <ResultsUl sentences={result.strengths} />
          </CollapsibleSection>

          <CollapsibleSection title="Improvement Suggestions">
            <ResultsUl sentences={result.improvements} />
          </CollapsibleSection>
        </div>
      </div>
    </motion.div>
  );
};

export default ResultCard;
