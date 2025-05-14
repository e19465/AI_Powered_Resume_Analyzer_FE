"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Trophy,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Copy,
  Check,
} from "lucide-react";
import resumeAnalyzerService from "@/services/ResumeAnalyzerService";
import Spinner from "@/components/shared/Spinner";
import ErrorState from "@/components/shared/ErrorState";
import { ProgressLink } from "@/components/nprogress/NProgressHandler";
import { getDynamicPageUrl } from "@/utils/shared";
import { DYNAMIC_PAGE_URLS, TOOL_PAGE_URLS } from "@/constants/pageUrls";
///////////////////////////////////////////////////////////////

interface Resume {
  id: string;
  original_filename: string;
  file: string;
  score: number;
  is_best_match: boolean;
}

interface Analysis {
  id: string;
  analysis: string;
  title: string;
  analysis_date: string;
  resumes: Resume[];
}

///////////////////////////////////////////////////////////////

const RecentAnalysesTable = () => {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [copiedResumeId, setCopiedResumeId] = useState<string | null>(null);
  const [analyses, setAnalyses] = useState<Analysis[]>([]);
  const [isAnalysesLoading, setIsAnalysesLoading] = useState<boolean>(false);
  const [isAnalysesError, setIsAnalysesError] = useState<boolean>(false);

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

  useEffect(() => {
    const fetchAnalyses = async () => {
      try {
        setIsAnalysesLoading(true);
        const response =
          await resumeAnalyzerService.getRecentResumeAnalysResults();
        setAnalyses(response?.data);
      } catch (err: any) {
        setIsAnalysesError(true);
        console.log("Error fetching analyses", err);
      } finally {
        setIsAnalysesLoading(false);
      }
    };
    fetchAnalyses();
  }, []);

  return (
    <div className="overflow-x-auto bg-primary/5 rounded-lg">
      {isAnalysesLoading && !isAnalysesError ? (
        <Spinner />
      ) : !isAnalysesLoading && isAnalysesError ? (
        <ErrorState />
      ) : (
        <table className="table w-full">
          <thead>
            <tr>
              <th>Analysis</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {analyses?.length > 0 ? (
              <>
                {analyses?.map((analysis) => (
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
                      <td>{analysis?.analysis_date}</td>
                      <td>
                        <ProgressLink
                          className="btn btn-ghost btn-sm"
                          href={getDynamicPageUrl(
                            analysis?.analysis,
                            DYNAMIC_PAGE_URLS.SINGLE_ANALYSIS_DETAILS
                          )}
                          target="_blank"
                        >
                          <span className="text-primary">View</span>

                          <ExternalLink className="h-4 w-4" />
                        </ProgressLink>
                      </td>
                    </tr>
                    <AnimatePresence>
                      {expandedId === analysis?.id && (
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
                                  {analysis?.resumes?.map((resume) => (
                                    <tr key={resume?.id}>
                                      <td>{resume?.original_filename}</td>
                                      <td>
                                        <div className="flex items-center gap-2">
                                          <a
                                            href={resume?.file}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center text-primary font-semibold hover:text-accent/80 transition-all duration-300 ease-in-out"
                                          >
                                            <span className="mr-1">
                                              View Resume
                                            </span>
                                            <ExternalLink className="h-4 w-4 text-primary transition-transform transform hover:translate-x-1" />
                                          </a>
                                          <button
                                            className="btn btn-ghost btn-xs"
                                            onClick={() =>
                                              copyToClipboard(
                                                resume?.file,
                                                resume?.id
                                              )
                                            }
                                          >
                                            {copiedResumeId === resume?.id ? (
                                              <Check className="h-3 w-3 text-success" />
                                            ) : (
                                              <Copy className="h-3 w-3" />
                                            )}
                                          </button>
                                        </div>
                                      </td>
                                      <td>
                                        <div className="badge badge-primary">
                                          {resume?.score}%
                                        </div>
                                      </td>
                                      <td>
                                        {resume?.is_best_match ? (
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
              </>
            ) : (
              <tr>
                <td colSpan={3} className="text-center">
                  No analyses found
                </td>
              </tr>
            )}
            <tr>
              <td colSpan={3} className="text-center">
                <ProgressLink
                  href={TOOL_PAGE_URLS.RESUME_ANALYZER}
                  className="btn btn-primary flex items-center gap-2 text-base-100"
                >
                  <span className="">Analyze a new resume</span>
                  <ExternalLink className="h-4 w-4" />
                </ProgressLink>
              </td>
            </tr>
          </tbody>
        </table>
      )}
    </div>
  );
};

export default RecentAnalysesTable;
