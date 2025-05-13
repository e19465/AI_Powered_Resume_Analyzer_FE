"use client";

import DashboardPageContainer from "@/components/dashboard/DashboardPageContainer";
import DashboardHeader from "@/components/dashboard/dashboard/DashboardHeader";
import CreditSummarySection from "@/components/dashboard/dashboard/CreditSummarySection";
import RecentAnalysesTable from "@/components/dashboard/dashboard/RecentAnalysesTable";
import UpgradePromptCard from "@/components/dashboard/dashboard/UpgradePromptCard";
import walletService from "@/services/WalletService";
import { useEffect } from "react";
import { useState } from "react";
import ErrorState from "@/components/shared/ErrorState";
import Spinner from "@/components/shared/Spinner";

// Mock data - replace with actual data from your API
// const mockData = {
//   credits: {
//     available: 5,
//     totalAnalyses: 25,
//     pricePerResume: 0.5,
//   },

// };

interface WalletDetails {
  available_credits: number;
  resume_count: number;
  price_per_resume: number;
}

const DashboardPage = () => {
  const [walletDetails, setWalletDetails] = useState<WalletDetails | null>(
    null
  );
  const [walletDetailsLoading, setWalletDetailsLoading] =
    useState<boolean>(false);
  const [walletDetailsError, setWalletDetailsError] = useState<boolean>(false);

  useEffect(() => {
    const getWalletDetails = async () => {
      try {
        setWalletDetailsLoading(true);
        const response = await walletService.getWalltetBalanceAndDetails();
        setWalletDetails(response?.data);
      } catch (err: any) {
        setWalletDetailsError(true);
        console.log("Something went wrong while fetching wallet details", err);
      } finally {
        setWalletDetailsLoading(false);
      }
    };
    getWalletDetails();
  }, []);

  return (
    <DashboardPageContainer>
      <div className="space-y-6 p-6">
        <DashboardHeader />

        {walletDetailsLoading && !walletDetailsError ? (
          <Spinner />
        ) : !walletDetailsLoading && walletDetailsError ? null : (
          <>
            {walletDetails ? (
              <>
                <UpgradePromptCard
                  availableCredits={walletDetails?.available_credits}
                />
                <CreditSummarySection
                  availableCredits={walletDetails?.available_credits}
                  totalAnalyses={walletDetails?.resume_count}
                  pricePerResume={walletDetails?.price_per_resume}
                />
              </>
            ) : null}
          </>
        )}

        <div className="card bg-base-100 border border-primary/30 shadow-xl">
          <div className="card-body">
            <h2 className="card-title">Recent Analyses</h2>
            <RecentAnalysesTable />
          </div>
        </div>
      </div>
    </DashboardPageContainer>
  );
};

export default DashboardPage;
