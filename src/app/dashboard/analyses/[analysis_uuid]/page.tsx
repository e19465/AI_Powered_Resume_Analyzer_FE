"use client";

import React, { use, useState } from "react";
import { motion } from "framer-motion";
import JobDescription from "@/components/dashboard/analysis/JobDescription";
import ResultCard from "@/components/analyzer/ResultCard";
import EmptyState from "@/components/dashboard/analysis/EmptyState";
import Modal from "@/components/shared/Modal";
import { Trash2 } from "lucide-react";
import DashboardPageContainer from "@/components/dashboard/DashboardPageContainer";
import CustomButton from "@/components/shared/CustomButton";
interface SingleAnalysisPageProps {
  params: Promise<{ analysis_uuid: string }>;
}

const response = {
  success: true,
  message: "Analysis results fetched successfully",
  data: {
    job_description: {
      id: 49,
      user: 2,
      text: "software engineer",
      uploaded_at: "2025-04-27T13:13:16.452604Z",
    },
    results: [
      {
        id: 29,
        resume: 71,
        job_description: 49,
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
        analysis_date: "2025-04-27T13:14:08.411169Z",
        is_best_match: false,
        analysis: "3a8c0501-c8f6-4706-b883-1336d9a01a41",
        resume_details: {
          id: 71,
          user: 2,
          file: "https://res.cloudinary.com/dfottrnuc/image/upload/v1745759601/resumes/4ce1b75b-714f-4237-bc3d-26c2fbe423bb.pdf",
          original_filename: "Blue Simple Professional CV Resume.pdf",
          uploaded_at: "2025-04-27T13:13:22.576493Z",
        },
      },
      {
        id: 30,
        resume: 72,
        job_description: 49,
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
        analysis_date: "2025-04-27T13:14:08.411169Z",
        is_best_match: true,
        analysis: "3a8c0501-c8f6-4706-b883-1336d9a01a41",
        resume_details: {
          id: 72,
          user: 2,
          file: "https://res.cloudinary.com/dfottrnuc/image/upload/v1745759602/resumes/7cbf7bbf-c3a5-42ed-a4ab-a9e8dfb3c980.pdf",
          original_filename: "Blue and White Clean and Professional Resume.pdf",
          uploaded_at: "2025-04-27T13:13:22.576493Z",
        },
      },
      {
        id: 31,
        resume: 71,
        job_description: 49,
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
        analysis_date: "2025-04-27T13:14:08.411169Z",
        is_best_match: false,
        analysis: "3a8c0501-c8f6-4706-b883-1336d9a01a41",
        resume_details: {
          id: 71,
          user: 2,
          file: "https://res.cloudinary.com/dfottrnuc/image/upload/v1745759601/resumes/4ce1b75b-714f-4237-bc3d-26c2fbe423bb.pdf",
          original_filename: "Blue Simple Professional CV Resume.pdf",
          uploaded_at: "2025-04-27T13:13:22.576493Z",
        },
      },
      {
        id: 32,
        resume: 72,
        job_description: 49,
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
        analysis_date: "2025-04-27T13:14:08.411169Z",
        is_best_match: true,
        analysis: "3a8c0501-c8f6-4706-b883-1336d9a01a41",
        resume_details: {
          id: 72,
          user: 2,
          file: "https://res.cloudinary.com/dfottrnuc/image/upload/v1745759602/resumes/7cbf7bbf-c3a5-42ed-a4ab-a9e8dfb3c980.pdf",
          original_filename: "Blue and White Clean and Professional Resume.pdf",
          uploaded_at: "2025-04-27T13:13:22.576493Z",
        },
      },
      {
        id: 33,
        resume: 71,
        job_description: 49,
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
        analysis_date: "2025-04-27T13:14:08.411169Z",
        is_best_match: false,
        analysis: "3a8c0501-c8f6-4706-b883-1336d9a01a41",
        resume_details: {
          id: 71,
          user: 2,
          file: "https://res.cloudinary.com/dfottrnuc/image/upload/v1745759601/resumes/4ce1b75b-714f-4237-bc3d-26c2fbe423bb.pdf",
          original_filename: "Blue Simple Professional CV Resume.pdf",
          uploaded_at: "2025-04-27T13:13:22.576493Z",
        },
      },
      {
        id: 34,
        resume: 72,
        job_description: 49,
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
        analysis_date: "2025-04-27T13:14:08.411169Z",
        is_best_match: true,
        analysis: "3a8c0501-c8f6-4706-b883-1336d9a01a41",
        resume_details: {
          id: 72,
          user: 2,
          file: "https://res.cloudinary.com/dfottrnuc/image/upload/v1745759602/resumes/7cbf7bbf-c3a5-42ed-a4ab-a9e8dfb3c980.pdf",
          original_filename: "Blue and White Clean and Professional Resume.pdf",
          uploaded_at: "2025-04-27T13:13:22.576493Z",
        },
      },
      {
        id: 35,
        resume: 71,
        job_description: 49,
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
        analysis_date: "2025-04-27T13:14:08.411169Z",
        is_best_match: false,
        analysis: "3a8c0501-c8f6-4706-b883-1336d9a01a41",
        resume_details: {
          id: 71,
          user: 2,
          file: "https://res.cloudinary.com/dfottrnuc/image/upload/v1745759601/resumes/4ce1b75b-714f-4237-bc3d-26c2fbe423bb.pdf",
          original_filename: "Blue Simple Professional CV Resume.pdf",
          uploaded_at: "2025-04-27T13:13:22.576493Z",
        },
      },
      {
        id: 36,
        resume: 72,
        job_description: 49,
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
        analysis_date: "2025-04-27T13:14:08.411169Z",
        is_best_match: true,
        analysis: "3a8c0501-c8f6-4706-b883-1336d9a01a41",
        resume_details: {
          id: 72,
          user: 2,
          file: "https://res.cloudinary.com/dfottrnuc/image/upload/v1745759602/resumes/7cbf7bbf-c3a5-42ed-a4ab-a9e8dfb3c980.pdf",
          original_filename: "Blue and White Clean and Professional Resume.pdf",
          uploaded_at: "2025-04-27T13:13:22.576493Z",
        },
      },
      {
        id: 37,
        resume: 71,
        job_description: 49,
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
        analysis_date: "2025-04-27T13:14:08.411169Z",
        is_best_match: false,
        analysis: "3a8c0501-c8f6-4706-b883-1336d9a01a41",
        resume_details: {
          id: 71,
          user: 2,
          file: "https://res.cloudinary.com/dfottrnuc/image/upload/v1745759601/resumes/4ce1b75b-714f-4237-bc3d-26c2fbe423bb.pdf",
          original_filename: "Blue Simple Professional CV Resume.pdf",
          uploaded_at: "2025-04-27T13:13:22.576493Z",
        },
      },
      {
        id: 38,
        resume: 72,
        job_description: 49,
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
        analysis_date: "2025-04-27T13:14:08.411169Z",
        is_best_match: true,
        analysis: "3a8c0501-c8f6-4706-b883-1336d9a01a41",
        resume_details: {
          id: 72,
          user: 2,
          file: "https://res.cloudinary.com/dfottrnuc/image/upload/v1745759602/resumes/7cbf7bbf-c3a5-42ed-a4ab-a9e8dfb3c980.pdf",
          original_filename: "Blue and White Clean and Professional Resume.pdf",
          uploaded_at: "2025-04-27T13:13:22.576493Z",
        },
      },
    ],
    title: "Internship Selection",
  },
};

const SingleAnalysisPage = ({ params }: SingleAnalysisPageProps) => {
  const resolvedParams = use(params);
  const { analysis_uuid } = resolvedParams;

  console.log("Analysis UUID: ", analysis_uuid);

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isDeleteAllModalOpen, setIsDeleteAllModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isAllAnalysesLoading, setIsAllAnalysesLoading] = useState(false);
  const [analysisToDelete, setAnalysisToDelete] = useState<string | null>(null);

  const handleDeleteSingleAnalysis = () => {
    // TODO: Implement delete functionality
    alert(analysisToDelete);
  };

  const handleDeleteAllAnalyses = () => {
    // TODO: Implement delete functionality
    alert("Delete all analyses");
  };

  const handleOpenModal = (analysis: string): void => {
    setAnalysisToDelete(analysis);
    setIsDeleteModalOpen(true);
  };

  return (
    <DashboardPageContainer>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="container mx-auto px-4 py-8 space-y-8"
      >
        <h1 className="text-2xl font-semibold text-center text-primary bg-primary/10 p-2 rounded-lg">
          {response?.data?.title}
        </h1>

        {/* Top Section - Job Description */}
        <JobDescription text={response.data.job_description.text} />

        {/* Middle Section - Results Grid */}
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold">Analysis Results</h2>

          {response.data.results.length === 0 ? (
            <EmptyState />
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-3 gap-6">
              {[...response.data.results]
                .sort(
                  (a, b) =>
                    (b.is_best_match ? 1 : 0) - (a.is_best_match ? 1 : 0)
                )
                .map((result, index) => (
                  <motion.div
                    key={result.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.1,
                    }}
                    className="relative"
                  >
                    <CustomButton
                      text=""
                      className="absolute top-2 right-2 p-2 bg-error/20 text-error rounded-full hover:bg-error/30 cursor-pointer z-10 transition"
                      onClick={() => handleOpenModal(result.analysis)}
                      icon={<Trash2 size={20} />}
                    />
                    <ResultCard
                      result={{
                        resume_id: result.resume_details.id,
                        original_filename:
                          result.resume_details.original_filename,
                        file_url: result.resume_details.file,
                        score: result.score,
                        strengths: result.strengths,
                        improvements: result.improvements,
                      }}
                      isBestMatch={result.is_best_match}
                    />
                  </motion.div>
                ))}
            </div>
          )}
        </div>

        {/* Bottom Section - Delete Button */}
        <div className="flex justify-end items-center mt-4">
          <CustomButton
            text="Delete Full Analysis"
            className="btn btn-outline btn-error gap-2 bg-base-100 hover:bg-error/10 border-2 text-error hover:border-error"
            onClick={() => setIsDeleteAllModalOpen(true)}
            icon={<Trash2 size={16} />}
          />
        </div>
      </motion.div>

      {isDeleteModalOpen && (
        <Modal
          isModelOpen={isDeleteModalOpen}
          isLoading={isLoading}
          handleClose={() => setIsDeleteModalOpen(false)}
          dialogQuestion="Are you sure you want to delete this analysis?"
          dialogText="This action cannot be undone. This analysis result with all data will be gone forever."
          handleAccept={handleDeleteSingleAnalysis}
          Icon={Trash2}
          loadingText="Deleting analysis..."
          notLoadingText="Delete Analysis"
        />
      )}

      {isDeleteAllModalOpen && (
        <Modal
          isModelOpen={isDeleteAllModalOpen}
          handleClose={() => setIsDeleteAllModalOpen(false)}
          dialogQuestion="Are you sure you want to delete all analyses?"
          dialogText="This action cannot be undone. All the data associated with this analysis will be lost permanently."
          handleAccept={handleDeleteAllAnalyses}
          Icon={Trash2}
          loadingText="Deleting all analyses..."
          notLoadingText="Delete All Analyses"
          isLoading={isAllAnalysesLoading}
        />
      )}
    </DashboardPageContainer>
  );
};

export default SingleAnalysisPage;
