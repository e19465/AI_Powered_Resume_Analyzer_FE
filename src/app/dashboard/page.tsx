"use client";

import DashboardPageContainer from "@/components/dashboard/DashboardPageContainer";
import DashboardHeader from "@/components/dashboard/dashboard/DashboardHeader";
import CreditSummarySection from "@/components/dashboard/dashboard/CreditSummarySection";
import RecentAnalysesTable from "@/components/dashboard/dashboard/RecentAnalysesTable";
import UpgradePromptCard from "@/components/dashboard/dashboard/UpgradePromptCard";
import React from "react";

// Mock data - replace with actual data from your API
const mockData = {
  credits: {
    available: 5,
    totalAnalyses: 25,
    pricePerResume: 0.5,
  },
  analyses: [
    {
      id: "1",
      title: "Software Engineer Analysis",
      date: "2024-03-20",
      resumes: [
        {
          id: "r1",
          name: "John's Resume.pdf",
          fileUrl: "https://example.com/resumes/john.pdf",
          score: 95,
          isBestMatch: true,
        },
        {
          id: "r2",
          name: "John's Resume v2.pdf",
          fileUrl: "https://example.com/resumes/john-v2.pdf",
          score: 88,
          isBestMatch: false,
        },
      ],
    },
    {
      id: "2",
      title: "Product Manager Analysis",
      date: "2024-03-19",
      resumes: [
        {
          id: "r3",
          name: "PM Resume.pdf",
          fileUrl: "https://example.com/resumes/pm.pdf",
          score: 92,
          isBestMatch: true,
        },
      ],
    },
  ],
};

const DashboardPage = () => {
  return (
    <DashboardPageContainer>
      <div className="space-y-6 p-6">
        <DashboardHeader />

        <UpgradePromptCard currentCredits={mockData.credits.available} />

        <CreditSummarySection
          availableCredits={mockData.credits.available}
          totalAnalyses={mockData.credits.totalAnalyses}
          pricePerResume={mockData.credits.pricePerResume}
        />

        <div className="card bg-base-100 border border-primary/30 shadow-xl">
          <div className="card-body">
            <h2 className="card-title">Recent Analyses</h2>
            <RecentAnalysesTable analyses={mockData.analyses} />
          </div>
        </div>
      </div>
    </DashboardPageContainer>
  );
};

export default DashboardPage;
