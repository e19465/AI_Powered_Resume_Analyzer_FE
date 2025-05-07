"use client";

import { LogOut } from "lucide-react";
import CustomButton from "./CustomButton";
///////////////////////////////////////////////////////////////

interface MobileLogoutButtonProps {
  onClick: () => void;
}

const MobileLogoutButton = ({ onClick }: MobileLogoutButtonProps) => {
  return (
    <CustomButton
      className="flex items-center justify-center p-2 text-primary hover:scale-110 transition-transform duration-200"
      onClick={onClick}
      icon={<LogOut className="w-5 h-5" />}
      defaultBtn={false}
    />
  );
};

export default MobileLogoutButton;
