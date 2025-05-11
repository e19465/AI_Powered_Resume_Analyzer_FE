"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Trophy,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Copy,
  Check,
} from "lucide-react";
///////////////////////////////////////////////////////////////

interface Resume {
  id: string;
  name: string;
  fileUrl: string;
  score: number;
  isBestMatch: boolean;
}

interface Analysis {
  id: string;
  title: string;
  date: string;
  resumes: Resume[];
}

interface RecentAnalysesTableProps {
  analyses: Analysis[];
}

///////////////////////////////////////////////////////////////

const RecentAnalysesTable: React.FC<RecentAnalysesTableProps> = ({
  analyses,
}) => {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [copiedResumeId, setCopiedResumeId] = useState<string | null>(null);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedResumeId(id);
    setTimeout(() => {
      setCopiedResumeId(null);
    }, 5000);
  };

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="overflow-x-auto bg-primary/5 rounded-lg">
      <table className="table w-full">
        <thead>
          <tr>
            <th>Analysis</th>
            <th>Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {analyses.map((analysis) => (
            <React.Fragment key={analysis.id}>
              <tr className="hover:bg-base-200">
                <td>
                  <button
                    className="btn btn-ghost btn-sm"
                    onClick={() => toggleExpand(analysis.id)}
                  >
                    {analysis.title}
                    {expandedId === analysis.id ? (
                      <ChevronUp className="ml-2 h-4 w-4" />
                    ) : (
                      <ChevronDown className="ml-2 h-4 w-4" />
                    )}
                  </button>
                </td>
                <td>{analysis.date}</td>
                <td>
                  <button className="btn btn-ghost btn-sm">
                    <span className="text-primary">View</span>
                    <ExternalLink className="h-4 w-4" />
                  </button>
                </td>
              </tr>
              <AnimatePresence>
                {expandedId === analysis.id && (
                  <motion.tr
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <td colSpan={3} className="p-0">
                      <div className="overflow-x-auto">
                        <table className="table w-full">
                          <thead>
                            <tr>
                              <th>Resume Name</th>
                              <th>File</th>
                              <th>Score</th>
                              <th>Best Match</th>
                            </tr>
                          </thead>
                          <tbody>
                            {analysis.resumes.map((resume) => (
                              <tr key={resume.id}>
                                <td>{resume.name}</td>
                                <td>
                                  <div className="flex items-center gap-2">
                                    <a
                                      href={resume.fileUrl}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="inline-flex items-center text-primary font-semibold hover:text-accent/80 transition-all duration-300 ease-in-out"
                                    >
                                      <span className="mr-1">View Resume</span>
                                      <ExternalLink className="h-4 w-4 text-primary transition-transform transform hover:translate-x-1" />
                                    </a>
                                    <button
                                      className="btn btn-ghost btn-xs"
                                      onClick={() =>
                                        copyToClipboard(
                                          resume.fileUrl,
                                          resume.id
                                        )
                                      }
                                    >
                                      {copiedResumeId === resume.id ? (
                                        <Check className="h-3 w-3 text-success" />
                                      ) : (
                                        <Copy className="h-3 w-3" />
                                      )}
                                    </button>
                                  </div>
                                </td>
                                <td>
                                  <div className="badge badge-primary">
                                    {resume.score}%
                                  </div>
                                </td>
                                <td>
                                  {resume.isBestMatch ? (
                                    <div className="flex items-center gap-1 text-yellow-500">
                                      <Trophy className="h-4 w-4" />
                                      <span>Best Match</span>
                                    </div>
                                  ) : (
                                    <span>-</span>
                                  )}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </td>
                  </motion.tr>
                )}
              </AnimatePresence>
            </React.Fragment>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default RecentAnalysesTable;
