"use client";

import React, { useEffect, useState } from "react";
import AnalysisDashboardCard from "@/components/dashboard/analysis/AnalysisDashboardCard";
import { motion } from "framer-motion";
import DashboardPageContainer from "@/components/dashboard/DashboardPageContainer";
import resumeAnalyzerService from "@/services/ResumeAnalyzerService";
import LoadingAnimated from "@/components/animated/LoadingAnimated";
import AnimatedContainer from "@/components/animated/AnimatedContainer";
///////////////////////////////////////////////////////////////

// Define types for the response data
type Analysis = {
  title: string;
  analysis_uuid: string;
  resume_count: number;
  avg_score: number;
  date: string;
};

type ResponseData = {
  success: boolean;
  message: string;
  data: Analysis[];
};

///////////////////////////////////////////////////////////////

// this is the response type

const PreviousAnalysesPage = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const [response, setResponse] = useState<ResponseData | null>(null);

  useEffect(() => {
    const getResults = async () => {
      try {
        setIsLoading(true);
        const response = await resumeAnalyzerService.getAnalyzerGroupResults();
        setResponse(response);
      } catch (error) {
        console.log(error);
        setIsError(true);
      } finally {
        setIsLoading(false);
      }
    };
    getResults();
  }, []);

  const titles = ["Fetching Grouped Results", "Hold on tight", "Almost there"];

  return (
    <DashboardPageContainer>
      <h1 className="text-3xl font-bold mb-8">Previous Analyses</h1>

      {isLoading && !isError ? (
        <AnimatedContainer>
          <LoadingAnimated titles={titles} heading="Fetching Grouped Results" />
        </AnimatedContainer>
      ) : !isLoading && isError ? (
        <div className="flex justify-center items-center h-screen">
          <p className="text-red-500">Error fetching grouped results</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {response?.data?.map((analysis, index) => (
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
              />
            </motion.div>
          ))}
        </div>
      )}
    </DashboardPageContainer>
  );
};

export default PreviousAnalysesPage;
