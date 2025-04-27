"use client";

import React from "react";
import AnalysisDashboardCard from "@/components/dashboard/AnalysisDashboardCard";
import { motion } from "framer-motion";
///////////////////////////////////////////////////////////////

// Define types for the response data
type Analysis = {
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
const response: ResponseData = {
  success: true,
  message: "Grouped results fetched successfully",
  data: [
    {
      analysis_uuid: "3a8c0501-c8f6-4706-b883-1336d9a01a41",
      resume_count: 2,
      avg_score: 4.25,
      date: "2025-04-27T13:14:08.411169Z",
    },
    {
      analysis_uuid: "65ba4b05-d564-430e-8c0f-faae147d2ba7",
      resume_count: 1,
      avg_score: 6.5,
      date: "2025-04-27T10:00:55.169370Z",
    },
  ],
};

const PreviousAnalysesPage = () => {
  const handleDelete = (analysis_uuid: string) => {
    // TODO: Implement delete functionality
    console.log("Delete analysis:", analysis_uuid);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Previous Analyses</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {response.data.map((analysis, index) => (
          <motion.div
            key={analysis.analysis_uuid}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
          >
            <AnalysisDashboardCard
              title={`Analysis ${index + 1}`}
              date={analysis.date}
              score={analysis.avg_score}
              analysis_uuid={analysis.analysis_uuid}
              onDelete={handleDelete}
            />
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default PreviousAnalysesPage;
