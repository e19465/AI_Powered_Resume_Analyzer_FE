"use client";
import { AlertCircle } from "lucide-react";
import { MIN_CREDITS } from "@/constants/shared";
interface UpgradePromptCardProps {
  currentCredits: number;
}

const UpgradePromptCard: React.FC<UpgradePromptCardProps> = ({
  currentCredits,
}) => {
  if (currentCredits > MIN_CREDITS) return null;

  return (
    <div className="bg-warning/10 border border-warning/30 shadow-lg mb-8 p-4 rounded-lg flex justify-between items-center">
      <div className="flex items-center gap-2">
        <AlertCircle className="h-6 w-6" />
        <div>
          <h3 className="font-bold">Low on Credits!</h3>
          <div className="text-sm">
            You have {currentCredits} credits remaining. Consider upgrading your
            plan to continue analyzing resumes.
          </div>
        </div>
      </div>
      <div className="flex-none">
        <button className="btn btn-sm btn-primary">Upgrade Now</button>
      </div>
    </div>
  );
};

export default UpgradePromptCard;
