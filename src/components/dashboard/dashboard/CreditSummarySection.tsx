import { CreditCard, FileText, Coins } from "lucide-react";
import CreditSummaryCard from "./CreditSummaryCard";
///////////////////////////////////////////////////////////////

interface CreditSummaryCardProps {
  availableCredits: number;
  totalAnalyses: number;
  pricePerResume: number;
}

///////////////////////////////////////////////////////////////

const CreditSummarySection: React.FC<CreditSummaryCardProps> = ({
  availableCredits,
  totalAnalyses,
  pricePerResume,
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
      <CreditSummaryCard
        icon={<CreditCard className="w-8 h-8" />}
        text="Available Credits"
        value={availableCredits}
        description="Credits Left"
      />

      <CreditSummaryCard
        icon={<FileText className="w-8 h-8" />}
        text="Total Analyses"
        value={totalAnalyses}
        description="Resumes Analyzed"
      />

      <CreditSummaryCard
        icon={<Coins className="w-8 h-8" />}
        text="Price per Resume"
        value={pricePerResume}
        description="Credits per Analysis"
      />
    </div>
  );
};

export default CreditSummarySection;
