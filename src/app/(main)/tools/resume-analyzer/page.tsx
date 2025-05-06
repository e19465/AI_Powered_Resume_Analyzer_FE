"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import UploadArea from "@/components/analyzer/UploadArea";
import JobDescriptionTextarea from "@/components/analyzer/JobDescriptionTextarea";
import TitleInput from "@/components/analyzer/TitleInput";
import AnalyzerResults from "@/components/analyzer/AnalyzerResults";
import { FileSearch, Loader2, Sparkles, RotateCcw } from "lucide-react";
import LoadingAnimated from "@/components/animated/LoadingAnimated";
import AnimatedContainer from "@/components/animated/AnimatedContainer";
import { SLOGAN } from "@/constants/shared";
import resumeAnalyzerService from "@/services/ResumeAnalyzerService";
import { useResponseHandler } from "@/hooks/useResponseHandler";
import CustomButton from "@/components/shared/CustomButton";
///////////////////////////////////////////////////////////////

interface ResumeAnalyzerResult {
  score: number;
  strengths: string[];
  improvements: string[];
  resume_id: number;
  original_filename: string;
  file_url: string;
}

interface ResumeAnalyzerResponse {
  success: boolean;
  message: string;
  data: {
    title: string;
    analysis: string;
    results: ResumeAnalyzerResult[];
    best_match: number;
  };
}

///////////////////////////////////////////////////////////////

const ResumeAnalyzerPage = () => {
  const [files, setFiles] = useState<File[]>([]);
  const [jobDescription, setJobDescription] = useState("");
  const [title, setTitle] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [results, setResults] = useState<ResumeAnalyzerResponse | null>(null);
  const { handleError, handleSuccess } = useResponseHandler();

  const handleFilesChange = (newFiles: File[]) => {
    setFiles(newFiles);
  };

  const handleJobDescriptionChange = (description: string) => {
    setJobDescription(description);
  };

  const handleAnalyze = async () => {
    if (files.length === 0 || !jobDescription.trim() || !title.trim()) return;
    setIsAnalyzing(true);
    try {
      const request_data = {
        title,
        job_description: jobDescription,
        resumes: files,
      };
      const response = await resumeAnalyzerService.analyzeResume(request_data);
      setResults(response);
      handleSuccess(response, "Analyzing successfull");
    } catch (error: any) {
      handleError(error?.response?.data, "Analysis failed");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleReset = () => {
    setFiles([]);
    setJobDescription("");
    setTitle("");
    setResults(null);
  };

  const titles = [
    "Initializing Resume Analysis",
    "Starting Secure Upload",
    "Parsing Resume Data",
    "Extracting Text Content",
    "Cleaning Extracted Information",
    "Standardizing Document Format",
    "Detecting Language and Locale",
    "Segmenting Resume Sections",
    "Identifying Header Information",
    "Reading Contact Details",
    "Analyzing Professional Summary",
    "Reviewing Objective Statement",
    "Extracting Work Experience",
    "Evaluating Job Titles & Roles",
    "Measuring Career Progression",
    "Analyzing Employment Duration",
    "Identifying Notable Projects",
    "Reviewing Technical Skills",
    "Assessing Soft Skills",
    "Mapping Skills to Job Roles",
    "Comparing Against Industry Benchmarks",
    "Evaluating Educational Background",
    "Verifying Academic Credentials",
    "Reviewing Certifications",
    "Checking Language Proficiency",
    "Detecting Gaps or Anomalies",
    "Flagging Potential Red Flags",
    "Assessing Resume Readability",
    "Checking Formatting and Structure",
    "Measuring Keyword Density",
    "Comparing to Target Role Requirements",
    "Performing AI-Powered Scoring",
    "Identifying Key Strengths",
    "Highlighting Improvement Areas",
    "Generating Summary Insights",
    "Compiling Scoring Metrics",
    "Preparing Final Report",
    "Finalizing Resume Analysis",
    "Securing Your Data",
    "Almost Done...",
    "Preparing Final Results",
    "Preparing Final Results",
    "Preparing Final Results",
    "Preparing Final Results",
    "Preparing Final Results",
    "Preparing Final Results",
    "Preparing Final Results",
    "Preparing Final Results",
    "Preparing Final Results",
    "Preparing Final Results",
    "Preparing Final Results",
    "Preparing Final Results",
    "Preparing Final Results",
    "Preparing Final Results",
    "Preparing Final Results",
    "Preparing Final Results",
    "Preparing Final Results",
    "Preparing Final Results",
    "Preparing Final Results",
    "Preparing Final Results",
    "Preparing Final Results",
    "Preparing Final Results",
  ];

  return (
    <div className="h-auto w-full overflow-x-hidden">
      {isAnalyzing ? (
        <AnimatedContainer>
          <LoadingAnimated
            titles={titles}
            heading="Resume Analysis In Progress"
          />
        </AnimatedContainer>
      ) : (
        <div className="container mx-auto px-4 py-8 max-w-4xl h-auto">
          <div className="relative flex flex-col items-center">
            <motion.h1
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-3xl font-bold mb-3 w-full text-center bg-gradient-to-r from-indigo-600 via-blue-600 to-purple-600 bg-clip-text text-transparent"
            >
              Analyze Your Resume
            </motion.h1>
            <span className="text-lg font-bold mb-8 w-full text-center bg-gradient-to-r from-purple-600 via-green-600 to-indigo-600 bg-clip-text text-transparent">
              {SLOGAN}
            </span>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="absolute top-1 right-[20%]"
            >
              <Sparkles className="w-6 h-6 text-indigo-500" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
              className="absolute top-1 left-[20%]"
            >
              <Sparkles className="w-5 h-5 text-purple-500" />
            </motion.div>
          </div>

          <div className="space-y-8">
            <UploadArea files={files} onFilesChange={handleFilesChange} />

            <TitleInput value={title} onChange={setTitle} />

            <JobDescriptionTextarea
              value={jobDescription}
              onChange={handleJobDescriptionChange}
            />

            <div className="flex justify-end gap-4">
              <CustomButton
                onClick={handleReset}
                icon={<RotateCcw className="w-5 h-5" />}
                text="Reset"
                className="btn-error"
              />
              <CustomButton
                onClick={handleAnalyze}
                icon={<FileSearch className="w-5 h-5" />}
                text="Analyze Resumes"
                className="btn-primary"
                disabled={
                  files.length === 0 || !jobDescription.trim() || !title.trim()
                }
                isLoading={isAnalyzing}
              />
            </div>

            {results && (
              <AnalyzerResults
                title={results?.data?.title}
                results={results?.data?.results}
                bestMatch={results?.data?.best_match}
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ResumeAnalyzerPage;
