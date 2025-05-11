import { CreditCard, FileText, Coins } from "lucide-react";

interface CreditSummaryCardProps {
  availableCredits: number;
  totalAnalyses: number;
  pricePerResume: number;
}

const CreditSummaryCard: React.FC<CreditSummaryCardProps> = ({
  availableCredits,
  totalAnalyses,
  pricePerResume,
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
      <div className="stat bg-primary/10 shadow rounded-lg">
        <div className="stat-figure text-primary">
          <CreditCard className="w-8 h-8" />
        </div>
        <div className="stat-title">Available Credits</div>
        <div className="stat-value text-primary">{availableCredits}</div>
        <div className="stat-desc">Credits Left</div>
      </div>

      <div className="stat bg-primary/10 shadow rounded-lg">
        <div className="stat-figure text-primary">
          <FileText className="w-8 h-8" />
        </div>
        <div className="stat-title">Total Analyses</div>
        <div className="stat-value text-primary">{totalAnalyses}</div>
        <div className="stat-desc">Resumes Analyzed</div>
      </div>

      <div className="stat bg-primary/10 shadow rounded-lg">
        <div className="stat-figure text-primary">
          <Coins className="w-8 h-8" />
        </div>
        <div className="stat-title">Price per Resume</div>
        <div className="stat-value text-primary">{pricePerResume}</div>
        <div className="stat-desc">Credits per Analysis</div>
      </div>
    </div>
  );
};

export default CreditSummaryCard;
