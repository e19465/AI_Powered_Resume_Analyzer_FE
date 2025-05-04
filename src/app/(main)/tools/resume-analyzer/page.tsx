"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import UploadArea from "@/components/analyzer/UploadArea";
import JobDescriptionTextarea from "@/components/analyzer/JobDescriptionTextarea";
import TitleInput from "@/components/analyzer/TitleInput";
import AnalyzerResults from "@/components/analyzer/AnalyzerResults";
import { FileSearch, Loader2, Sparkles } from "lucide-react";
import LoadingAnimated from "@/components/animated/LoadingAnimated";
import AnimatedContainer from "@/components/animated/AnimatedContainer";
import { SLOGAN } from "@/constants/shared";
///////////////////////////////////////////////////////////////

const response = {
  success: true,
  message: "Analysis results processed successfully",
  data: {
    title: "Internship Selection",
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
  const [results, setResults] = useState<ResumeAnalyzerResponse | null>(
    response
  );
  const [isLoading, setIsLoading] = useState(true);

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
      const formData = new FormData();
      files.forEach((file) => {
        formData.append("resumes", file);
      });
      formData.append("jobDescription", jobDescription);
      formData.append("title", title);

      // TODO: Implement actual API call
    } catch (error) {
      console.error("Analysis failed:", error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const titles = [
    "Analyzing",
    "Please Wait",
    "We're on it",
    "Processing",
    "Finalizing",
    "Parsing Resume Data",
    "Extracting Key Information",
    "Evaluating Work Experience",
    "Assessing Skill Set",
    "Matching Against Industry Standards",
    "Performing AI-Powered Analysis",
    "Reviewing Achievements & Certifications",
    "Identifying Strengths & Improvements",
    "Generating Detailed Insights",
    "Preparing Final Assessment",
  ];

  useEffect(() => {
    const activateAccount = async () => {
      try {
        await new Promise((resolve) => setTimeout(resolve, 10000));
        // TODO: Call the API to activate the account
        setIsLoading(false);
      } catch (error) {
        console.error("Activation error:", error);
      } finally {
        setIsLoading(false);
      }
    };

    activateAccount();
  }, []);

  return (
    <div className="h-auto w-full overflow-x-hidden">
      {isLoading ? (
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

            <div className="flex justify-end">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`btn btn-primary gap-2 ${
                  (files.length === 0 ||
                    !jobDescription.trim() ||
                    !title.trim() ||
                    isAnalyzing) &&
                  "btn-disabled"
                }`}
                onClick={handleAnalyze}
                disabled={
                  files.length === 0 ||
                  !jobDescription.trim() ||
                  !title.trim() ||
                  isAnalyzing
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
