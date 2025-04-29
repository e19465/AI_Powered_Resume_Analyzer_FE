"use client";

import { LogOut } from "lucide-react";

const LogOutButton = ({ onClick }: { onClick: () => void }) => {
  return (
    <button
      className="flex items-center gap-2 text-primary hover:scale-105 transition-transform duration-200 cursor-pointer"
      onClick={onClick}
    >
      <LogOut className="w-5 h-5" />
      <span className="hidden lg:block">Logout</span>
    </button>
  );
};

export default LogOutButton;
