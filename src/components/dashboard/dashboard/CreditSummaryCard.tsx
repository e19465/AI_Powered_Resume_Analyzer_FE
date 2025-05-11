import React from "react";
///////////////////////////////////////////////////////////////

interface CreditSummaryCardProps {
  icon: React.ReactNode;
  text: string;
  value: number;
  description: string;
}
///////////////////////////////////////////////////////////////

const CreditSummaryCard: React.FC<CreditSummaryCardProps> = ({
  icon,
  text,
  value,
  description,
}) => {
  return (
    <div className="stat bg-primary/10 shadow rounded-lg">
      <div className="stat-figure text-primary">{icon}</div>
      <div className="stat-title">{text}</div>
      <div className="stat-value text-primary">{value}</div>
      <div className="stat-desc">{description}</div>
    </div>
  );
};

export default CreditSummaryCard;
