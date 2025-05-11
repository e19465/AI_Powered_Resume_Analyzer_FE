"use client";

import React, { useEffect, useState, useOptimistic } from "react";
import AnalysisDashboardCard from "@/components/dashboard/analysis/AnalysisDashboardCard";
import EmptyAnalysisCard from "@/components/dashboard/analysis/EmptyAnalysisCard";
import { motion } from "framer-motion";
import DashboardPageContainer from "@/components/dashboard/DashboardPageContainer";
import resumeAnalyzerService from "@/services/ResumeAnalyzerService";
import LoadingAnimated from "@/components/animated/LoadingAnimated";
import AnimatedContainer from "@/components/animated/AnimatedContainer";
import ErrorState from "@/components/shared/ErrorState";
///////////////////////////////////////////////////////////////

// Define types for the response data
type Analysis = {
  title: string;
  analysis_uuid: string;
  resume_count: number;
  avg_score: number;
  date: string;
};

///////////////////////////////////////////////////////////////

const PreviousAnalysesPage = () => {
  const titles = [
    "Fetching Grouped Results",
    "Hold on tight",
    "Almost there...",
  ];
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const [groupedResults, setGroupedResults] = useState<Analysis[] | []>([]);

  // Optimistic UI updates
  const [optimisticResults, showOptimisticResults] = useOptimistic(
    groupedResults,
    (prev: Analysis[] | [], deletedAnalysisUuid: string) => {
      if (!prev) return [];
      return prev.filter(
        (analysis) => analysis.analysis_uuid !== deletedAnalysisUuid
      );
    }
  );

  useEffect(() => {
    const getResults = async () => {
      try {
        setIsLoading(true);
        const response = await resumeAnalyzerService.getAnalyzerGroupResults();
        setGroupedResults(response?.data);
      } catch (error: any) {
        console.log("Error fetching grouped results:", error);
        setIsError(true);
      } finally {
        setIsLoading(false);
      }
    };
    getResults();
  }, []);

  return (
    <DashboardPageContainer>
      <h1 className="text-3xl font-bold mb-8">Previous Analyses</h1>

      {isLoading && !isError ? (
        <AnimatedContainer>
          <LoadingAnimated titles={titles} heading="Fetching Grouped Results" />
        </AnimatedContainer>
      ) : !isLoading && isError ? (
        <ErrorState
          title="Something went wrong"
          message="We're having trouble loading your analyses. Please try again later or contact support if the issue persists."
        />
      ) : optimisticResults?.length === 0 ? (
        <EmptyAnalysisCard />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {optimisticResults?.map((analysis, index) => (
            <motion.div
              key={analysis.analysis_uuid}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <AnalysisDashboardCard
                title={analysis.title}
                date={analysis.date}
                score={analysis.avg_score}
                analysis_uuid={analysis.analysis_uuid}
                setGroupedResults={setGroupedResults}
                showOptimisticResults={showOptimisticResults}
              />
            </motion.div>
          ))}
        </div>
      )}
    </DashboardPageContainer>
  );
};

export default PreviousAnalysesPage;
