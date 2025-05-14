"use client";

import { AlertCircle, Gem } from "lucide-react";
import { MIN_CREDITS } from "@/constants/shared";
import CustomButton from "@/components/shared/CustomButton";
///////////////////////////////////////////////////////////////

interface UpgradePromptCardProps {
  availableCredits: number;
}

///////////////////////////////////////////////////////////////

const UpgradePromptCard: React.FC<UpgradePromptCardProps> = ({
  availableCredits,
}) => {
  if (availableCredits > MIN_CREDITS) return null;

  return (
    <div className="bg-warning/10 border border-warning/30 shadow-lg mb-8 p-4 rounded-lg flex  flex-col md:flex-row justify-between items-center gap-4">
      <div className="flex flex-col md:flex-row items-center gap-2">
        <AlertCircle className="h-6 w-6" />
        <div className="text-center md:text-left text-sm">
          <h3 className="font-bold">Low on Credits!</h3>
          <div className="">
            You have {availableCredits} credits remaining. Consider upgrading
            your plan to continue analyzing resumes.
          </div>
        </div>
      </div>
      <div className="flex-none">
        <CustomButton
          text="Upgrade Now"
          className="btn btn-sm btn-primary"
          onClick={() => {
            alert("We will introduce this feature soon");
          }}
          icon={<Gem size={16} />}
        />
      </div>
    </div>
  );
};

export default UpgradePromptCard;
