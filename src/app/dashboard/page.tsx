import DashboardPageContainer from "@/components/dashboard/DashboardPageContainer";
import React from "react";

const DashboardPage = () => {
  return (
    <DashboardPageContainer>
      <div className="space-y-6">
        <div className="stats shadow">
          <div className="stat">
            <div className="stat-title">Total Resumes</div>
            <div className="stat-value">12</div>
            <div className="stat-desc">↗︎ 4 (22%)</div>
          </div>

          <div className="stat">
            <div className="stat-title">Analyzed Today</div>
            <div className="stat-value">3</div>
            <div className="stat-desc">↗︎ 1 (33%)</div>
          </div>

          <div className="stat">
            <div className="stat-title">Success Rate</div>
            <div className="stat-value">98%</div>
            <div className="stat-desc">↗︎ 2%</div>
          </div>
        </div>

        <div className="card bg-base-200">
          <div className="card-body">
            <h2 className="card-title">Welcome to your Dashboard!</h2>
            <p>Here you can manage your resumes, view analytics, and more.</p>
          </div>
        </div>
      </div>
    </DashboardPageContainer>
  );
};

export default DashboardPage;
