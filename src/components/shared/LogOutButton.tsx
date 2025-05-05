"use client";

import CustomButton from "./CustomButton";
///////////////////////////////////////////////////////////////

const LogOutButton = ({ onClick }: { onClick: () => void }) => {
  return (
    <CustomButton
      onClick={onClick}
      text="Logout"
      className="flex items-center gap-2 text-primary hover:scale-105 transition-transform duration-200 cursor-pointer bg-primary/10 px-4 py-2 rounded-md shadow-md shadow-primary/50 border border-primary/50"
    />
  );
};

export default LogOutButton;
