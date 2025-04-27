"use client";

import React from "react";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import ScoreBar from "./ScoreBar";
import CollapsibleSection from "./CollapsibleSection";

interface ResultCardProps {
  filename: string;
  fileUrl: string;
  score: number;
  strengths: string[];
  improvements: string[];
  isBestMatch: boolean;
}

const ResultCard: React.FC<ResultCardProps> = ({
  filename,
  fileUrl,
  score,
  strengths,
  improvements,
  isBestMatch,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`card bg-base-100 shadow-xl ${
        isBestMatch ? "ring-2 ring-primary" : ""
      }`}
    >
      <div className="card-body">
        <div className="flex items-center justify-between">
          <h3 className="card-title">
            <a
              href={fileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-primary transition-colors"
            >
              {filename}
              <ExternalLink className="w-4 h-4" />
            </a>
          </h3>
          {isBestMatch && (
            <span className="badge badge-primary">Best Match</span>
          )}
        </div>

        <ScoreBar score={score} />

        <div className="space-y-4 mt-4">
          <CollapsibleSection title="Strengths" isOpen>
            <ul className="list-disc list-inside space-y-1">
              {strengths.map((strength, index) => (
                <li key={index}>{strength}</li>
              ))}
            </ul>
          </CollapsibleSection>

          <CollapsibleSection title="Improvement Suggestions">
            <ul className="list-disc list-inside space-y-1">
              {improvements.map((improvement, index) => (
                <li key={index}>{improvement}</li>
              ))}
            </ul>
          </CollapsibleSection>
        </div>
      </div>
    </motion.div>
  );
};

export default ResultCard;
