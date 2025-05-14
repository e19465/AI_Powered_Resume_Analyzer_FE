"use client";

import {
  startTransition,
  use,
  useEffect,
  useOptimistic,
  useState,
} from "react";
import { motion } from "framer-motion";
import JobDescription from "@/components/dashboard/analysis/JobDescription";
import ResultCard from "@/components/analyzer/ResultCard";
import EmptyState from "@/components/shared/EmptyState";
import Modal from "@/components/shared/Modal";
import { Trash2 } from "lucide-react";
import DashboardPageContainer from "@/components/dashboard/DashboardPageContainer";
import CustomButton from "@/components/shared/CustomButton";
import resumeAnalyzerService from "@/services/ResumeAnalyzerService";
import ErrorState from "@/components/shared/ErrorState";
import AnimatedContainer from "@/components/animated/AnimatedContainer";
import LoadingAnimated from "@/components/animated/LoadingAnimated";
import { useResponseHandler } from "@/hooks/useResponseHandler";
import { useRouter } from "next/navigation";
import { DASHBOARD_PAGE_URLS } from "@/constants/pageUrls";
///////////////////////////////////////////////////////////////

interface SingleAnalysisPageProps {
  params: Promise<{ analysis_uuid: string }>;
}

interface ResumeDetails {
  id: number;
  user: number;
  file: string;
  original_filename: string;
  uploaded_at: string;
}

interface AnalysisResult {
  id: number;
  resume: number;
  job_description: number;
  score: number;
  strengths: string[];
  improvements: string[];
  analysis_date: string;
  is_best_match: boolean;
  analysis: string;
  resume_details: ResumeDetails;
}

interface JobDescription {
  id: number;
  user: number;
  text: string;
  uploaded_at: string;
}

///////////////////////////////////////////////////////////////

const SingleAnalysisPage = ({ params }: SingleAnalysisPageProps) => {
  const titles = ["Fetching Analysis", "Hold on tight", "Almost there..."];
  const router = useRouter();
  const resolvedParams = use(params);
  const { analysis_uuid } = resolvedParams;
  console.log("analysis_uuid", analysis_uuid);
  const { handleError, handleSuccess } = useResponseHandler();
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isDeleteAllModalOpen, setIsDeleteAllModalOpen] = useState(false);
  const [isFetchingAnalysis, setIsFetchingAnalysis] = useState(false);
  const [isFetchingAnalysisError, setIsFetchingAnalysisError] = useState(false);
  const [isAllAnalysesDeleting, setIsAllAnalysesDeleting] = useState(false);
  const [resultToDeleteId, setResultToDeleteId] = useState<number | null>(null);
  const [jobDescription, setJobDescription] = useState<JobDescription | null>(
    null
  );
  const [analysisTitle, setAnalysisTitle] = useState<string | null>(null);
  const [analysisResults, setAnalysisResults] = useState<AnalysisResult[]>([]);

  const [optimisticResults, showOptimisticResults] = useOptimistic(
    analysisResults,
    (prev: AnalysisResult[] | [], deletedAnalysisId: number) => {
      if (!prev) return [];
      return prev.filter((analysis) => analysis.id !== deletedAnalysisId);
    }
  );

  useEffect(() => {
    const fetchAnalysisResults = async () => {
      try {
        setIsFetchingAnalysis(true);
        const response = await resumeAnalyzerService.getSingleAnalysisResult(
          analysis_uuid
        );
        setJobDescription(response?.data?.job_description);
        setAnalysisResults(response?.data?.results);
        setAnalysisTitle(response?.data?.title);
      } catch (error: any) {
        console.log("Error fetching analysis results:", error);
        setIsFetchingAnalysisError(true);
      } finally {
        setIsFetchingAnalysis(false);
      }
    };
    fetchAnalysisResults();
  }, [analysis_uuid]);

  const handleDeleteSingleAnalysis = () => {
    if (!resultToDeleteId) return;

    // immediately close the modal for optimistic results
    setIsDeleteModalOpen(false);

    startTransition(async () => {
      try {
        // show optimistic results
        showOptimisticResults(resultToDeleteId);

        // API call for actual response
        await resumeAnalyzerService.deleteAnalysisById(resultToDeleteId);

        // If API call success, then remove actually
        setAnalysisResults((prev) =>
          prev.filter((analysis) => analysis.id !== resultToDeleteId)
        );
        
        // when no analysis results are left, redirect to the analyses pagess
        if (analysisResults.length === 0) {
          router.push(DASHBOARD_PAGE_URLS.ANALYSES);
        }
      } catch (error: any) {
        handleError(error);
      }
    });
  };

  const handleDeleteAllAnalyses = async () => {
    if (!analysis_uuid) {
      return;
    }

    setIsAllAnalysesDeleting(true);
    try {
      const response = await resumeAnalyzerService.deleteAnalyzerGroupByGroupId(
        analysis_uuid
      );
      setIsDeleteAllModalOpen(false);
      setAnalysisResults([]);
      handleSuccess(response, "All analysis results deleted successfully");
      router.push(DASHBOARD_PAGE_URLS.ANALYSES);
    } catch (error: any) {
      handleError(error?.response?.data, "Failed to delete analysis");
    } finally {
      setIsAllAnalysesDeleting(false);
    }
  };

  const handleOpenModal = (id: number): void => {
    setResultToDeleteId(id);
    setIsDeleteModalOpen(true);
  };

  return (
    <DashboardPageContainer>
      {isFetchingAnalysis && !isFetchingAnalysisError ? (
        <AnimatedContainer>
          <LoadingAnimated titles={titles} heading="Fetching Grouped Results" />
        </AnimatedContainer>
      ) : !isFetchingAnalysis && isFetchingAnalysisError ? (
        <ErrorState
          title="Something went wrong"
          message="We're having trouble loading your analyses. Please try again later or contact support if the issue persists."
        />
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="container mx-auto px-4 py-8 space-y-8"
        >
          <h1 className="text-2xl font-semibold text-center text-primary bg-primary/10 p-2 rounded-lg">
            {analysisTitle}
          </h1>

          {/* Top Section - Job Description */}
          {jobDescription && <JobDescription text={jobDescription.text} />}

          {/* Middle Section - Results Grid */}
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold">Analysis Results</h2>

            {analysisResults.length === 0 ? (
              <EmptyState
                heading="No Analysis Results Found"
                message="It seems there are no analysis results available for this job description. You can try running a new analysis or check back later."
              />
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-3 gap-6">
                {[...optimisticResults]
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
                        onClick={() => handleOpenModal(result.id)}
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
      )}

      {/* Delete Single Analysis Modal */}
      <Modal
        isModelOpen={isDeleteModalOpen}
        isLoading={false}
        handleClose={() => setIsDeleteModalOpen(false)}
        dialogQuestion="Are you sure you want to delete this analysis?"
        dialogText="This action cannot be undone. This analysis result with all data will be gone forever."
        handleAccept={handleDeleteSingleAnalysis}
        Icon={Trash2}
        loadingText="Deleting analysis..."
        notLoadingText="Delete Analysis"
      />

      {/* Delete All Analyses Modal */}
      <Modal
        isModelOpen={isDeleteAllModalOpen}
        handleClose={() => setIsDeleteAllModalOpen(false)}
        dialogQuestion="Are you sure you want to delete all analyses?"
        dialogText="This action cannot be undone. All the data associated with this analysis will be lost permanently."
        handleAccept={handleDeleteAllAnalyses}
        Icon={Trash2}
        loadingText="Deleting all analyses..."
        notLoadingText="Delete All Analyses"
        isLoading={isAllAnalysesDeleting}
      />
    </DashboardPageContainer>
  );
};

export default SingleAnalysisPage;
