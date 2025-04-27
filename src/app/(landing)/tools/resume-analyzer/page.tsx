"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import UploadArea from "@/components/analyzer/UploadArea";
import JobDescriptionTextarea from "@/components/analyzer/JobDescriptionTextarea";
import AnalyzerResults from "@/components/analyzer/AnalyzerResults";
import { FileSearch, Loader2 } from "lucide-react";

const response = {
  success: true,
  message: "Analysis results processed successfully",
  data: {
    analysis: "3a8c0501-c8f6-4706-b883-1336d9a01a41",
    results: [
      {
        score: 1.0,
        strengths: [
          "Project management and leadership experience in marketing roles",
          "Strong educational background in business management",
          "Effective communication and organizational skills",
        ],
        improvements: [
          "Tailor the resume to highlight technical skills relevant to software engineering (e.g., programming languages, software development methodologies, tools).",
          "Remove marketing-specific content (e.g., campaign management, brand consistency) and replace with software engineering projects or technical achievements.",
          "Add certifications, coursework, or self-taught skills in computer science, algorithms, or software development.",
          "Fix formatting inconsistencies (e.g., repeated contact info, unclear work experience timelines).",
          "Include quantifiable achievements (e.g., software projects, code contributions, problem-solving examples).",
        ],
        resume_id: 71,
        original_filename: "Blue Simple Professional CV Resume.pdf",
        file_url:
          "https://res.cloudinary.com/dfottrnuc/image/upload/v1745759601/resumes/4ce1b75b-714f-4237-bc3d-26c2fbe423bb.pdf",
      },
      {
        score: 7.5,
        strengths: [
          "Relevant full-stack development experience with technologies like Django, React, Express.js, MongoDB, and AWS.",
          "Hands-on project contributions showcasing both frontend and backend skills (APIs, security with JWT, cloud integration).",
          "Demonstrated teamwork through collaborative projects and leadership in hardware-software integration (e.g., Pera Ride).",
          "Strong academic background with a 3.45 GPA in Computer Engineering.",
          "Exposure to coding competitions (e.g., ACES), highlighting problem-solving abilities.",
        ],
        improvements: [
          "Clarify education timeline (e.g., correct dates for university vs. school).",
          "Improve formatting consistency (e.g., fix inconsistent spacing, standardize case usage).",
          "Add quantifiable achievements in projects (e.g., performance metrics, user impact).",
          "Simplify non-technical sections (e.g., reduce focus on football/societies).",
          "Specify programming languages and tools under 'Technical Skills' instead of broad terms.",
          "Ensure GitHub profile is accessible and includes relevant project repositories.",
          "Remove references section unless explicitly requested by employer.",
          "Fix spacing errors (e.g., 'M a r c h 2 0 2 4') for readability.",
        ],
        resume_id: 72,
        original_filename: "Blue and White Clean and Professional Resume.pdf",
        file_url:
          "https://res.cloudinary.com/dfottrnuc/image/upload/v1745759602/resumes/7cbf7bbf-c3a5-42ed-a4ab-a9e8dfb3c980.pdf",
      },
    ],
    best_match: 72,
  },
};

const ResumeAnalyzerPage = () => {
  const [files, setFiles] = useState<File[]>([]);
  const [jobDescription, setJobDescription] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [results, setResults] = useState<any>(response);

  const handleFilesChange = (newFiles: File[]) => {
    setFiles(newFiles);
  };

  const handleJobDescriptionChange = (description: string) => {
    setJobDescription(description);
  };

  const handleAnalyze = async () => {
    if (files.length === 0 || !jobDescription.trim()) return;

    setIsAnalyzing(true);
    try {
      const formData = new FormData();
      files.forEach((file) => {
        formData.append("resumes", file);
      });
      formData.append("jobDescription", jobDescription);

      // TODO: Implement actual API call
    } catch (error) {
      console.error("Analysis failed:", error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl font-bold mb-8"
      >
        Resume Analyzer
      </motion.h1>

      <div className="space-y-8">
        <UploadArea files={files} onFilesChange={handleFilesChange} />
        <JobDescriptionTextarea
          value={jobDescription}
          onChange={handleJobDescriptionChange}
        />

        <div className="flex justify-end">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`btn btn-primary gap-2 ${
              (files.length === 0 || !jobDescription.trim() || isAnalyzing) &&
              "btn-disabled"
            }`}
            onClick={handleAnalyze}
            disabled={
              files.length === 0 || !jobDescription.trim() || isAnalyzing
            }
          >
            {isAnalyzing ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <FileSearch className="w-5 h-5" />
                Analyze Resumes
              </>
            )}
          </motion.button>
        </div>

        {results && (
          <AnalyzerResults
            results={results.data.results}
            bestMatch={results.data.best_match}
          />
        )}
      </div>
    </div>
  );
};

export default ResumeAnalyzerPage;
